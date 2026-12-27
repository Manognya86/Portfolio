"""Draws the two charts in the README from results/results.json."""
import json
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt

INK, SOFT, GRID, PAPER = "#191919", "#666666", "#e4e4e4", "#ffffff"
CLEAR = dict(facecolor=PAPER, edgecolor="none", pad=1.2)      # keeps grid lines out of the words
BLUE, ORANGE, GRAY = "#257de0", "#f47230", "#8c8c8c"
NAMES = ["0.25", "0.5", "1", "2", "4", "8", "none"]
PLACES = [0, 1, 2, 3, 4, 5, 6.3]                          # "none" stands apart: it is not a point on the epsilon scale
plt.rcParams.update({"font.family": ["Segoe UI", "Arial", "DejaVu Sans"], "font.size": 13, "text.color": INK})


def frame(title, below, low, high, step):
    figure, axes = plt.subplots(figsize=(9, 5), dpi=200, facecolor=PAPER)
    axes.set_facecolor(PAPER)
    axes.set_xlim(-0.35, 8.6)
    axes.set_ylim(low, high)
    axes.set_yticks(range(int(low), int(high) + 1, step), [f"{y}%" for y in range(int(low), int(high) + 1, step)])
    axes.set_xticks(PLACES, NAMES[:-1] + ["no\nprivacy"])
    axes.set_xlabel("ε, the smaller the stricter", color=SOFT, loc="left", labelpad=-4)
    axes.tick_params(length=0, colors=SOFT, pad=8)
    axes.hlines(range(int(low), int(high) + 1, step), -0.35, 6.6, color=GRID, linewidth=0.7, zorder=0)
    for side in axes.spines.values():
        side.set_visible(False)
    figure.text(0.02, 0.955, title, fontsize=17, fontweight="bold", va="center")
    figure.text(0.02, 0.895, below, fontsize=13, color=SOFT, va="center")
    figure.subplots_adjust(left=0.075, right=0.995, top=0.85, bottom=0.14)
    return figure, axes


def line(axes, values, color, label, numbers=(), offset=9, shift=0.0):
    axes.plot(PLACES[:-1], values[:-1], color=color, linewidth=2, solid_capstyle="round", zorder=2)
    axes.scatter(PLACES, values, s=70, color=color, edgecolor=PAPER, linewidth=1.6, zorder=3, clip_on=False)
    for i in numbers:
        axes.annotate(f"{values[i]:.1f}%", (PLACES[i], values[i]), (0, offset), textcoords="offset points", ha="center",
                      va="bottom" if offset > 0 else "top", fontsize=12.5, bbox=CLEAR, zorder=1)
    axes.text(PLACES[-1] + 0.32, values[-1] + shift, label, va="center", fontsize=13, linespacing=1.25)


def draw(measured, folder):
    folder = Path(folder)
    figure, axes = frame("What privacy costs", "Digits read correctly in 10,000 new pictures, after training with 60,000", 88, 100, 2)
    accuracy = {kind: [100 * measured["accuracy"][kind][n]["mean"] for n in NAMES] for kind in ("edges", "pixels")}
    line(axes, accuracy["edges"], BLUE, "Linear model\non edge features", (0, 2, 6), shift=0.35)
    line(axes, accuracy["pixels"], ORANGE, "Neural network\non the pixels", (0, 2, 6), -10, shift=-0.75)
    figure.savefig(folder / "accuracy.png")
    plt.close(figure)

    figure, axes = frame("What privacy protects against", "An attacker guesses which pictures were in the training data. A coin toss is right 50% of the time.", 40, 100, 10)
    attack = measured["membership"]
    limit = [100 * attack[n]["most that is possible"] for n in NAMES[:-1]]
    axes.plot(PLACES[:-1], limit, color=GRAY, linewidth=2, zorder=1)
    axes.text(PLACES[3] + 0.3, 94.6, "No attacker can do better than this", ha="right", fontsize=13, color=SOFT, bbox=CLEAR, zorder=1)
    line(axes, [100 * attack[n]["right guesses, unusual pictures"] for n in NAMES], ORANGE, "Unusual pictures", (2, 5, 6))
    line(axes, [100 * attack[n]["right guesses, usual pictures"] for n in NAMES], BLUE, "Usual pictures", (6,), -10)
    figure.savefig(folder / "attack.png")
    plt.close(figure)


if __name__ == "__main__":
    results = Path(__file__).resolve().parent / "results"
    draw(json.loads((results / "results.json").read_text(encoding="utf-8")), results)
