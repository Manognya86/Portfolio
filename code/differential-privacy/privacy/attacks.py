"""What can go wrong without differential privacy: re-identification (section 1) and membership inference (section 4.1)."""
import numpy as np


def stand_out(*columns):
    """How many records are the only ones with their combination of values. Whoever knows these values has found the person."""
    _, place, count = np.unique(np.column_stack(columns), axis=0, return_inverse=True, return_counts=True)
    return int((count[place.ravel()] == 1).sum())


def guess_membership(losses, member):
    """Was this record in the training data? The attacker says yes if the model makes a small error on it (Yeom et al. 2018).

    The limit for "small" is chosen on one half of the records and tried on the other. Returns the share of right
    guesses, with members and others counted equally: 0.5 is as good as a coin.
    """
    losses, member = np.asarray(losses), np.asarray(member, bool)
    known, other = np.arange(len(losses)) % 2 == 0, np.arange(len(losses)) % 2 == 1

    def right(half, limit):
        said = losses[half] <= limit
        return (said[member[half]].mean() + (~said[~member[half]]).mean()) / 2

    limits = np.quantile(losses[known], np.linspace(0, 1, 201))
    return float(right(other, max(limits, key=lambda limit: right(known, limit))))


def most_right_guesses(epsilon, delta=0.0):
    """The share of right guesses that no attacker can pass, whatever they do and know (Kairouz, Oh and Viswanath 2015)."""
    return float((1 + delta * np.exp(-epsilon)) / (1 + np.exp(-epsilon)))
