"""MNIST, 70,000 pictures of handwritten digits (11 MB, downloaded once), and the edge features made from them."""
import gzip
import hashlib
import urllib.request
from pathlib import Path

import numpy as np

FOLDER = Path(__file__).resolve().parent.parent / "data"
SOURCE = "https://ossci-datasets.s3.amazonaws.com/mnist/"
FILES = {
    "train-images-idx3-ubyte.gz": "f68b3c2dcbeaaa9fbdd348bbdeb94873",
    "train-labels-idx1-ubyte.gz": "d53e105ee54ea40749a09fcbcd1e9432",
    "t10k-images-idx3-ubyte.gz": "9fb629c4189551a2d022fa330f9573f3",
    "t10k-labels-idx1-ubyte.gz": "ec29112dd5afa0611ce80d1b7f02629c",
}


def read(name, header):
    path = FOLDER / name
    if not path.exists():
        with urllib.request.urlopen(SOURCE + name, timeout=60) as answer:
            content = answer.read()
        if hashlib.md5(content).hexdigest() != FILES[name]:
            raise OSError(f"{name} was not downloaded completely, please try again")
        FOLDER.mkdir(exist_ok=True)
        path.write_bytes(content)
    return np.frombuffer(gzip.decompress(path.read_bytes()), np.uint8, offset=header)


def pictures(part):
    """One row of 784 numbers from 0 to 1 for each picture. `part` is "train" (60,000) or "t10k" (10,000)."""
    return read(f"{part}-images-idx3-ubyte.gz", 16).reshape(-1, 784).astype(np.float32) / 255


def labels(part):
    """The digits that the pictures show."""
    return read(f"{part}-labels-idx1-ubyte.gz", 8).astype(int)


def edges(x, cells=(4, 7), directions=8):
    """How strong the edges are, by direction, in small squares of the picture (HOG, Dalal and Triggs 2005).

    Every picture is worked on by itself and nothing is learned from the data, so this step costs no privacy.
    """
    rows = []
    for start in range(0, len(x), 4000):
        p = np.pad(x[start:start + 4000].reshape(-1, 28, 28), ((0, 0), (1, 1), (1, 1)))
        across, down = p[:, 1:-1, 2:] - p[:, 1:-1, :-2], p[:, 2:, 1:-1] - p[:, :-2, 1:-1]
        strength, angle = np.hypot(across, down), np.arctan2(down, across) / (2 * np.pi) * directions
        first = np.floor(angle)
        n, i, j = np.ogrid[:len(p), :28, :28]
        maps = np.zeros((len(p), 28, 28, directions), np.float32)
        for k, share in ((first, 1 - (angle - first)), (first + 1, angle - first)):
            maps[n, i, j, k.astype(int) % directions] += strength * share
        parts = [np.sqrt(maps.reshape(-1, 28 // c, c, 28 // c, c, directions).sum((2, 4))).reshape(len(p), -1) for c in cells]
        rows.append(np.hstack([10 * f / (np.linalg.norm(f, axis=1, keepdims=True) + 1e-6) for f in parts]))
    return np.concatenate(rows) / np.float32(np.sqrt(len(cells)))        # each row has length 10, about that of a picture
