"""Answers with noise: the Laplace mechanism (section 3.2), the exponential mechanism (3.3) and randomized response (5.1).

The sensitivity is the most that one person can change the exact answer (section 3.1). For a count it is 1.
"""
import numpy as np


def laplace(answer, sensitivity, epsilon, rng):
    """The exact answer plus Laplace noise of scale sensitivity / epsilon."""
    return answer + rng.laplace(0, sensitivity / epsilon, np.shape(answer))


def exponential_chances(scores, sensitivity, epsilon):
    """The chance of every candidate, proportional to exp(epsilon * score / (2 * sensitivity))."""
    exponent = epsilon * np.asarray(scores, float) / (2 * sensitivity)
    chances = np.exp(exponent - exponent.max())
    return chances / chances.sum()


def exponential(scores, sensitivity, epsilon, rng):
    """Picks one candidate, a better one more often. For answers that are not numbers."""
    return int(rng.choice(len(scores), p=exponential_chances(scores, sensitivity, epsilon)))


def randomized_response(values, choices, epsilon, rng):
    """Everybody adds the noise on their own: the truth with chance p, otherwise one of the other values.

    Nobody has to be trusted with the real answers. RAPPOR in Google Chrome is built on this idea.
    """
    truth = np.exp(epsilon) / (np.exp(epsilon) + choices - 1)
    other = (values + rng.integers(1, choices, len(values))) % choices
    return np.where(rng.random(len(values)) < truth, values, other)


def count_responses(reports, choices, epsilon):
    """How many people really have each value, worked out from the reports of `randomized_response`. Right on average."""
    truth = np.exp(epsilon) / (np.exp(epsilon) + choices - 1)
    lie = (1 - truth) / (choices - 1)
    return (np.bincount(reports, minlength=choices) - len(reports) * lie) / (truth - lie)
