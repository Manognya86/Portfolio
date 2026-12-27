"""How much privacy a training run has used up (section 4.2 of the paper, "Privacy Analysis").

DP-SGD adds Gaussian noise to a random sample of the data in every step. The accountant follows the Renyi divergence
between the outputs with and without one person (Mironov 2017; Mironov, Talwar and Zhang 2019), adds it up over the
steps, and turns the sum into an (epsilon, delta) guarantee. It is the successor of the moments accountant.
"""
import numpy as np
from scipy.special import gammaln, logsumexp

ORDERS = np.concatenate([np.arange(2, 128), np.arange(128, 513, 16)])


def renyi_step(rate, noise, orders=ORDERS):
    """Renyi divergence of one step: Gaussian noise with standard deviation noise * clip, sampling rate `rate`."""
    if noise == 0:
        return np.full(len(orders), np.inf)
    if rate == 1:
        return np.asarray(orders) / (2 * noise**2)
    out = []
    for a in orders:
        k = np.arange(a + 1)
        binomial = gammaln(a + 1) - gammaln(k + 1) - gammaln(a - k + 1)
        terms = binomial + k * np.log(rate) + (a - k) * np.log1p(-rate) + (k * k - k) / (2 * noise**2)
        out.append(logsumexp(terms) / (a - 1))
    return np.maximum(out, 0)


def to_epsilon(renyi, delta, orders=ORDERS):
    """The smallest epsilon that the Renyi divergences prove for this delta (Canonne, Kamath and Steinke 2020)."""
    a = np.asarray(orders, float)
    return max(0.0, float(np.min(renyi + np.log1p(-1 / a) - np.log(delta * a) / (a - 1))))


def epsilon_spent(rate, noise, steps, delta):
    """Epsilon after `steps` steps of DP-SGD."""
    return to_epsilon(steps * renyi_step(rate, noise), delta)


def noise_for(epsilon, delta, rate, steps):
    """The smallest noise multiplier that keeps `steps` steps within epsilon."""
    low, high = 0.2, 1.0
    while epsilon_spent(rate, high, steps, delta) > epsilon:
        low, high = high, high * 2
    while high - low > 1e-4 * high:
        middle = (low + high) / 2
        if epsilon_spent(rate, middle, steps, delta) > epsilon:
            low = middle
        else:
            high = middle
    return high
