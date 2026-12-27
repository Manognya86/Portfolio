"""Differentially private stochastic gradient descent (section 4.2).

What makes it fast: for one person, the gradient of a layer is the outer product of the layer's input and its error
signal. So its length can be found, and the gradient shortened, without building it for every person (Goodfellow 2015).
"""
import numpy as np

from .accountant import epsilon_spent, noise_for


class Network:
    """A classifier with tanh layers and a softmax at the end. Without hidden layers it is a linear model."""

    def __init__(self, sizes, rng):
        self.weights = [(rng.normal(size=(a, b)) / np.sqrt(a)).astype(np.float32) for a, b in zip(sizes, sizes[1:])]
        self.biases = [np.zeros(b, np.float32) for b in sizes[1:]]

    @property
    def parameters(self):
        return self.weights + self.biases

    def forward(self, x):
        """The input of every layer, and the scores of the classes."""
        inputs = [x]
        for w, b in zip(self.weights[:-1], self.biases):
            inputs.append(np.tanh(inputs[-1] @ w + b))
        return inputs, inputs[-1] @ self.weights[-1] + self.biases[-1]

    def backward(self, x, y):
        """Inputs and error signals of every layer, one row for each person."""
        inputs, scores = self.forward(x)
        signals = [np.exp(log_softmax(scores))]
        signals[0][np.arange(len(y)), y] -= 1
        for w, a in zip(self.weights[:0:-1], inputs[:0:-1]):
            signals.insert(0, signals[0] @ w.T * (1 - a * a))
        return inputs, signals

    def losses(self, x, y):
        return -log_softmax(self.forward(x)[1])[np.arange(len(y)), y]

    def accuracy(self, x, y):
        return float((self.forward(x)[1].argmax(1) == y).mean())


def log_softmax(scores):
    scores = scores - scores.max(1, keepdims=True)
    return scores - np.log(np.exp(scores).sum(1, keepdims=True))


def gradient_lengths(inputs, signals):
    """The length of each person's gradient, over all layers. The 1 stands for the bias."""
    return np.sqrt(sum(((a * a).sum(1) + 1) * (d * d).sum(1) for a, d in zip(inputs, signals)))


def clipped_sum(net, x, y, clip):
    """The sum of all gradients, each shortened to `clip` if it is longer: one person changes the sum by at most `clip`."""
    inputs, signals = net.backward(x, y)
    shorten = np.minimum(1, clip / np.maximum(gradient_lengths(inputs, signals), 1e-12))[:, None]
    signals = [d * shorten for d in signals]
    return [a.T @ d for a, d in zip(inputs, signals)] + [d.sum(0) for d in signals]


def train(x, y, epsilon, delta=1e-5, hidden=(), lot=2000, epochs=20, rate=1.0, clip=1.0, seed=0):
    """Trains on one row of `x` for each person. With epsilon=inf it is ordinary training: no clipping, no noise.

    Returns the network and a record of the privacy that was spent.
    """
    rng = np.random.default_rng(seed)
    net = Network((x.shape[1], *hidden, int(y.max()) + 1), rng)
    private, chance = np.isfinite(epsilon), lot / len(x)
    steps = int(np.ceil(epochs / chance))
    noise = noise_for(epsilon, delta, chance, steps) if private else 0.0
    for step in range(steps):
        drawn = np.flatnonzero(rng.random(len(x)) < chance)
        total = clipped_sum(net, x[drawn], y[drawn], clip if private else np.inf)              # 1. gradients, 2. clipping
        if private:
            total = [g + noise * clip * rng.standard_normal(g.shape, np.float32) for g in total]    # 3. noise
        for p, g in zip(net.parameters, total):
            p -= rate * (1 - 0.9 * step / steps) * g / lot                                     # 4. update
    spent = epsilon_spent(chance, noise, steps, delta) if private else np.inf
    return net, {"epsilon": spent, "delta": delta, "noise": noise, "steps": steps, "chance": chance}
