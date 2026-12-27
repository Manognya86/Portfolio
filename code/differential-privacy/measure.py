"""Takes every measurement in the README: results/results.json, results/accuracy.png and results/attack.png.

    python measure.py           everything
    python measure.py --quick   fewer repetitions, for a first look
"""
import argparse
import json
import os
from multiprocessing import Pool
from pathlib import Path

os.environ.setdefault("OPENBLAS_NUM_THREADS", "1")          # one training run per processor core is faster
os.environ.setdefault("OMP_NUM_THREADS", "1")

import numpy as np
from sklearn.datasets import load_diabetes

from privacy.attacks import guess_membership, most_right_guesses, stand_out
from privacy.data import FOLDER, edges, labels, pictures
from privacy.dpsgd import train
from privacy.mechanisms import count_responses, exponential_chances, laplace, randomized_response

RESULTS = Path(__file__).resolve().parent / "results"
NONE = np.inf                                               # epsilon without any protection
EPSILONS = (0.25, 0.5, 1, 2, 4, 8, NONE)

# The learning rates were chosen on 10,000 training pictures that were held back, by the highest accuracy on them.
# The 10,000 test pictures are used for the result only.
MODELS = {
    "edges": dict(hidden=(), clip=5.0, rates=(0.3, 0.8, 1.6, 3.2, 4.0, 6.0, 0.6), ordinary=dict(lot=200, epochs=40)),
    "pixels": dict(hidden=(128,), clip=1.0, rates=(1.6, 2.8, 6.0, 12.0, 16.0, 24.0, 0.3), ordinary=dict(lot=100, epochs=40)),
}
FEW = dict(rates=(0.1, 0.15, 0.2, 0.4, 0.8, 1.5, 0.6), pictures=2000, unusual=0.02)


def rows(kind, part):
    """The inputs of a model, kept on disk so that all runs share them."""
    path = FOLDER / f"{kind}-{part}.npy"
    if not path.exists():
        np.save(path, edges(pictures(part)) if kind == "edges" else pictures(part))
    return np.asarray(np.load(path, mmap_mode="r"))


def accuracy(job):
    """Section 4.2: trains with one epsilon and reads the 10,000 test pictures."""
    kind, epsilon, seed = job
    model = MODELS[kind]
    settings = model["ordinary"] if epsilon == NONE else dict(lot=2000, epochs=20)
    net, spent = train(rows(kind, "train"), labels("train"), epsilon, hidden=model["hidden"], clip=model["clip"],
                       rate=model["rates"][EPSILONS.index(epsilon)], seed=seed, **settings)
    return kind, epsilon, net.accuracy(rows(kind, "t10k"), labels("t10k")), spent


def membership(job):
    """Section 4.1: each of 4,000 pictures is in the training data with a chance of one half. How well does the model know it?

    Two in a hundred are unusual: they have a wrong label, so a model can only learn them by heart.
    """
    epsilon, seed = job
    rng, all_of_them = np.random.default_rng(1000 + seed), 2 * FEW["pictures"]
    chosen = rng.permutation(60_000)[:all_of_them]
    x, y = rows("edges", "train")[chosen], labels("train")[chosen]
    unusual = np.arange(all_of_them) < FEW["unusual"] * all_of_them
    y[unusual] = (y[unusual] + rng.integers(1, 10, unusual.sum())) % 10
    member = rng.random(all_of_them) < 0.5
    settings = dict(lot=100, epochs=30) if epsilon == NONE else dict(lot=500, epochs=20)
    net, _ = train(x[member], y[member], epsilon, clip=5.0, rate=FEW["rates"][EPSILONS.index(epsilon)], seed=seed, **settings)
    return epsilon, net.losses(x, y), member, unusual, net.accuracy(rows("edges", "t10k"), labels("t10k"))


def answers(rng):
    """Sections 1, 3.2, 3.3 and 5.1, on 442 diabetes patients (Efron et al. 2004) and on the labels of the digits."""
    age, sex, body_mass_index = load_diabetes(scaled=False).data[:, :3].T
    over_60 = int((age > 60).sum())
    decades = np.bincount((age // 10).astype(int))
    digits = labels("train")
    real = np.bincount(digits)
    result = {
        "patients": len(age),
        "alone with age and sex": stand_out(age, sex),
        "alone with age, sex and body mass index": stand_out(age, sex, body_mass_index),
        "patients over 60": over_60,
        "patients by decade of age": decades.tolist(),
        "by epsilon": {},
    }
    for epsilon in (0.1, 0.5, 1, 2):
        local = [count_responses(randomized_response(digits, 10, epsilon, rng), 10, epsilon) - real for _ in range(100)]
        result["by epsilon"][str(epsilon)] = {
            "Laplace: mean error of a count": float(np.abs(laplace(np.full(100_000, float(over_60)), 1, epsilon, rng) - over_60).mean()),
            "exponential: chance of the largest decade": float(exponential_chances(decades, 1, epsilon).max()),
            "randomized response: mean error of a count, 60,000 people": float(np.abs(local).mean()),
        }
    return result


def summary(values):
    return {"mean": float(np.mean(values)), "deviation": float(np.std(values, ddof=1)), "runs": len(values)}


def name(epsilon):
    return "none" if epsilon == NONE else f"{epsilon:g}"


def measure(quick, processes):
    for kind in MODELS:
        for part in ("train", "t10k"):
            rows(kind, part)
    result = {"answers": answers(np.random.default_rng(0)), "accuracy": {kind: {} for kind in MODELS}, "membership": {}}
    with Pool(processes) as pool:
        jobs = [(kind, epsilon, seed) for kind in ("pixels", "edges") for epsilon in EPSILONS for seed in range(2 if quick else 5)]
        runs = pool.map(accuracy, jobs, chunksize=1)
        for kind in MODELS:
            for epsilon in EPSILONS:
                mine = [r for r in runs if r[:2] == (kind, epsilon)]
                spent = mine[0][3]
                result["accuracy"][kind][name(epsilon)] = summary([r[2] for r in mine]) | {"noise": spent["noise"], "steps": spent["steps"]}
        runs = pool.map(membership, [(epsilon, seed) for epsilon in EPSILONS for seed in range(10 if quick else 100)], chunksize=5)
        for epsilon in EPSILONS:
            mine = [r for r in runs if r[0] == epsilon]
            losses, member, unusual = (np.concatenate([r[i] for r in mine]) for i in (1, 2, 3))
            result["membership"][name(epsilon)] = {
                "right guesses, usual pictures": guess_membership(losses[~unusual], member[~unusual]),
                "right guesses, unusual pictures": guess_membership(losses[unusual], member[unusual]),
                "most that is possible": 1.0 if epsilon == NONE else most_right_guesses(epsilon, 1e-5),
                "accuracy": summary([r[4] for r in mine]),
            }
    return result


if __name__ == "__main__":
    options = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    options.add_argument("--quick", action="store_true")
    options.add_argument("--processes", type=int, default=max(1, (os.cpu_count() or 2) // 2))
    options = options.parse_args()
    measured = measure(options.quick, options.processes)
    RESULTS.mkdir(exist_ok=True)
    (RESULTS / "results.json").write_text(json.dumps(measured, indent=1) + "\n", encoding="utf-8")
    from charts import draw
    draw(measured, RESULTS)
    print(json.dumps(measured, indent=1))
