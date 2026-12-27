"""Checks the algorithms against published values, against exact calculations and against the definition itself."""
import sys
from pathlib import Path

import numpy as np
import pytest
from scipy.stats import norm

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from privacy.accountant import ORDERS, epsilon_spent, noise_for, renyi_step, to_epsilon
from privacy.attacks import guess_membership, most_right_guesses, stand_out
from privacy.data import edges
from privacy.dpsgd import Network, clipped_sum, gradient_lengths, train
from privacy.mechanisms import count_responses, exponential, exponential_chances, laplace, randomized_response


# ---- Laplace, exponential, randomized response

def test_laplace_error_is_sensitivity_over_epsilon():
    rng = np.random.default_rng(0)
    for epsilon in (0.1, 1, 5):
        noisy = laplace(np.full(200_000, 40.0), 1, epsilon, rng)
        assert noisy.mean() == pytest.approx(40, abs=0.02 / epsilon)
        assert np.abs(noisy - 40).mean() == pytest.approx(1 / epsilon, rel=0.02)


def test_laplace_keeps_the_promise():
    """With and without one person, no answer may be more than exp(epsilon) times as likely."""
    rng, epsilon = np.random.default_rng(1), 0.7
    bins = np.linspace(95, 106, 23)
    a = np.histogram(laplace(np.full(1_000_000, 100.0), 1, epsilon, rng), bins)[0]
    b = np.histogram(laplace(np.full(1_000_000, 101.0), 1, epsilon, rng), bins)[0]
    assert max((a / b).max(), (b / a).max()) < np.exp(epsilon) * 1.03
    assert max((a / b).max(), (b / a).max()) > np.exp(epsilon) * 0.97        # and it is used to the full


def test_exponential_keeps_the_promise():
    rng, epsilon = np.random.default_rng(2), 0.9
    for _ in range(300):
        scores = rng.integers(0, 50, 8).astype(float)
        neighbor = scores + rng.uniform(-1, 1, 8)                             # one person changes every score by 1 at most
        a, b = (exponential_chances(s, 1, epsilon) for s in (scores, neighbor))
        assert max((a / b).max(), (b / a).max()) <= np.exp(epsilon) * (1 + 1e-9)


def test_exponential_draws_with_these_chances():
    rng, scores = np.random.default_rng(3), [3, 5, 4, 0]
    drawn = np.bincount([exponential(scores, 1, 1.5, rng) for _ in range(20_000)], minlength=4) / 20_000
    assert drawn == pytest.approx(exponential_chances(scores, 1, 1.5), abs=0.015)


def test_randomized_response():
    rng, real = np.random.default_rng(4), np.repeat(np.arange(5), [500, 1000, 1500, 3000, 4000])
    estimates = [count_responses(randomized_response(real, 5, 1.0, rng), 5, 1.0) for _ in range(300)]
    assert np.mean(estimates, 0) == pytest.approx([500, 1000, 1500, 3000, 4000], abs=30)
    truth = np.exp(1) / (np.exp(1) + 4)
    assert truth / ((1 - truth) / 4) == pytest.approx(np.exp(1))              # the most that one report can tell


# ---- Accountant

def older_conversion(renyi, delta):
    return float(np.min(renyi + np.log(1 / delta) / (ORDERS - 1)))


def test_published_values():
    """Abadi et al. 2016 and the MNIST tutorial of TensorFlow Privacy. Both use the older conversion to epsilon."""
    assert older_conversion(10_000 * renyi_step(0.01, 4), 1e-5) == pytest.approx(1.26, abs=0.005)
    for noise, epochs, published in ((1.3, 15, 1.19), (1.1, 60, 3.01)):
        steps = epochs * 60_000 / 256
        assert older_conversion(steps * renyi_step(256 / 60_000, noise), 1e-5) == pytest.approx(published, abs=0.005)
    assert epsilon_spent(0.01, 4, 10_000, 1e-5) < 1.26                        # the newer conversion proves more


def test_renyi_divergence_against_the_integral():
    rate, noise = 0.05, 1.3
    x = np.linspace(-40, 40, 400_001)
    without, with_person = norm.pdf(x, 0, noise), (1 - rate) * norm.pdf(x, 0, noise) + rate * norm.pdf(x, 1, noise)
    for order in (2, 5, 16):
        integral = np.trapezoid(without * (with_person / without) ** order, x)
        assert renyi_step(rate, noise, [order])[0] == pytest.approx(np.log(integral) / (order - 1), rel=1e-6)


def test_never_promises_too_much():
    """Compared with the exact epsilon, from the full distribution of the privacy loss over all steps."""
    rate, noise, steps, delta = 0.02, 1.1, 400, 1e-5
    width, half = 1e-4, 2**19
    x = np.linspace(-14 * noise, 14 * noise + 1, 2_000_001)
    loss = np.log1p(rate * np.expm1((2 * x - 1) / (2 * noise**2)))
    weight = ((1 - rate) * norm.pdf(x, 0, noise) + rate * norm.pdf(x, 1, noise)) * (x[1] - x[0])
    one = np.bincount(np.round(loss / width).astype(int) + half, weight, minlength=2 * half)
    total = np.fft.irfft(np.fft.rfft(np.fft.ifftshift(one)) ** steps, 2 * half)
    losses = np.fft.ifftshift(np.arange(-half, half)) * width

    def exact_delta(epsilon):
        more = losses > epsilon
        return (total[more] * -np.expm1(epsilon - losses[more])).sum()

    low, high = 0.0, 20.0
    for _ in range(50):
        middle = (low + high) / 2
        low, high = (middle, high) if exact_delta(middle) > delta else (low, middle)
    assert high < epsilon_spent(rate, noise, steps, delta) < 1.15 * high


def test_noise_for_hits_the_target():
    for epsilon in (0.25, 1, 8):
        noise = noise_for(epsilon, 1e-5, 0.03, 600)
        assert 0.999 * epsilon < epsilon_spent(0.03, noise, 600, 1e-5) <= epsilon
    assert to_epsilon(renyi_step(0.03, 0), 1e-5) == np.inf


# ---- DP-SGD

def small_problem(people=40):
    rng = np.random.default_rng(5)
    return Network((6, 5, 4, 3), rng), rng.normal(size=(people, 6)).astype(np.float32), rng.integers(0, 3, people)


def test_gradient_against_finite_differences():
    net, x, y = small_problem()
    net.weights, net.biases = [w.astype(float) for w in net.weights], [b.astype(float) for b in net.biases]
    gradients = clipped_sum(net, x.astype(float), y, np.inf)
    for p, g in zip(net.parameters, gradients):
        for place in np.ndindex(p.shape):
            kept = p[place]
            p[place] = kept + 1e-5
            up = net.losses(x, y).sum()
            p[place] = kept - 1e-5
            down = net.losses(x, y).sum()
            p[place] = kept
            assert g[place] == pytest.approx((up - down) / 2e-5, abs=1e-5)


def test_lengths_are_those_of_the_full_gradients():
    net, x, y = small_problem()
    lengths = gradient_lengths(*net.backward(x, y))
    for i in range(len(x)):
        full = np.concatenate([g.ravel() for g in clipped_sum(net, x[i:i + 1], y[i:i + 1], np.inf)])
        assert lengths[i] == pytest.approx(np.linalg.norm(full), rel=1e-4)


def test_one_person_changes_the_sum_by_at_most_clip():
    net, x, y = small_problem()
    clip = float(np.median(gradient_lengths(*net.backward(x, y))))            # half of them are shortened
    everybody = np.concatenate([g.ravel() for g in clipped_sum(net, x, y, clip)])
    changes = []
    for i in range(len(x)):
        others = np.arange(len(x)) != i
        changes.append(np.linalg.norm(everybody - np.concatenate([g.ravel() for g in clipped_sum(net, x[others], y[others], clip)])))
    assert max(changes) <= clip * 1.0001
    assert sum(np.isclose(changes, clip, rtol=1e-3)) >= len(x) // 2 - 1


def test_training_stays_within_epsilon_and_learns():
    rng = np.random.default_rng(6)
    y = rng.integers(0, 3, 6000)
    x = (np.eye(3)[y].repeat(4, 1) * 2 + rng.normal(size=(6000, 12))).astype(np.float32)
    net, spent = train(x[:5000], y[:5000], epsilon=1, lot=500, epochs=10, clip=2, seed=1)
    assert spent["epsilon"] <= 1 and spent["noise"] > 0
    assert net.accuracy(x[5000:], y[5000:]) > 0.9
    again, _ = train(x[:5000], y[:5000], epsilon=1, lot=500, epochs=10, clip=2, seed=1)
    assert all((a == b).all() for a, b in zip(net.parameters, again.parameters))


# ---- Attacks and features

def test_records_that_stand_out():
    assert stand_out([30, 30, 41, 41, 52], [1, 1, 1, 2, 1]) == 3


def test_attack_and_its_limit():
    rng, member = np.random.default_rng(7), np.arange(40_000) % 4 < 2
    assert guess_membership(rng.normal(size=40_000), member) == pytest.approx(0.5, abs=0.02)
    assert guess_membership(rng.normal(size=40_000) - 100 * member, member) > 0.99
    assert most_right_guesses(0) == 0.5 and most_right_guesses(1) == pytest.approx(0.731, abs=0.001)
    # One answer of the Laplace mechanism: the best attack reaches the known optimum and stays below the limit.
    answers = laplace(np.where(member, 1.0, 0.0), 1, 1.0, rng)
    assert guess_membership(-answers, member) == pytest.approx(1 - np.exp(-0.5) / 2, abs=0.01)
    assert guess_membership(-answers, member) < most_right_guesses(1)


def test_edges_of_one_picture_do_not_depend_on_the_others():
    pictures = np.random.default_rng(8).random((5, 784), np.float32)
    assert edges(pictures)[3] == pytest.approx(edges(pictures[3:4])[0], abs=1e-5)
    assert np.linalg.norm(edges(pictures), axis=1) == pytest.approx(np.full(5, 10), abs=1e-3)
