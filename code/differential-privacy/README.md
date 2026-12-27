# Differential privacy

Code for the term paper *Differential Privacy: Algorithms for Privacy-Preserving Data Analysis in the Modern Era* (University of Michigan-Dearborn, fall 2025). The [video](https://www.youtube.com/watch?v=cYLn8A8qjrU) explains the ideas in 25 minutes.

The paper describes the algorithms. This code, added in December 2026, implements them in NumPy, without a privacy library, and measures two things: what privacy costs, and what it protects against.

Epsilon (ε) says how strict the privacy is. With ε = 1, taking one person out of the data changes the chance of any result by at most a factor of about 2.7. The smaller ε, the stricter. DP-SGD also allows a tiny exception δ, here 0.00001.

## What privacy costs

A model learns to read handwritten digits from 60,000 pictures (MNIST). Each picture stands for the data of one person. DP-SGD limits the influence of every single picture and adds noise, so that the finished model says very little about any one of them.

![Accuracy for each epsilon. The linear model on edge features stays between 96.3% and 98.2%, the neural network on the pixels between 90.4% and 95.5%.](results/accuracy.png)

| Digits read correctly | ε = 0.5 | ε = 1 | ε = 2 | ε = 8 | no privacy |
|---|---:|---:|---:|---:|---:|
| **Linear model on edge features** | **97.0%** | **97.6%** | **97.9%** | **98.2%** | **98.6%** |
| Neural network on the pixels | 91.7% | 93.1% | 94.4% | 95.5% | 98.0% |
| As published: network of Abadi et al., 2016 | 90% | | 95% | 97% | 98.3% |

Strict privacy (ε = 1) costs the linear model about 1 point of accuracy and the network about 5. The reason is the edge features: they are worked out for each picture by itself and nothing is learned from the data, so they cost no privacy (an idea from Tramèr and Boneh, 2021). The network has to learn everything from noisy steps.

Averages of 5 training runs. The test pictures were used for the result only.

## What privacy protects against

**Leaving out the names is not enough.** In a public data set of 442 diabetes patients without names, 432 are the only ones with their age, sex and body mass index. Whoever knows these three things about one of them can look up that person's blood values.

**A model gives people away as well.** Here it was trained with about 2,000 of 4,000 pictures. An attacker who can see how large its errors are guesses which ones. Two in a hundred pictures have a wrong label. A model can only learn these by heart; they stand for people who are different from all others.

![The share of right guesses for each epsilon. Unusual pictures: 51.5% at epsilon 1, 76.6% without privacy.](results/attack.png)

| Right guesses | ε = 0.5 | ε = 1 | ε = 2 | ε = 8 | no privacy |
|---|---:|---:|---:|---:|---:|
| Unusual pictures | 51.6% | 51.5% | 52.0% | 54.7% | 76.6% |
| Usual pictures | 50.8% | 50.9% | 51.1% | 51.4% | 52.5% |
| No attacker can do better than | 62.2% | 73.1% | 88.1% | over 99.9% | 100% |
| Digits read correctly by this model | 83.5% | 90.1% | 93.0% | 95.2% | 96.6% |

The last row shows the price of a small data set: with 2,000 pictures instead of 60,000, the same ε = 1 costs 6.5 points. The more people take part, the less each of them matters.

## Answers instead of records

For a single number there is no need to train anything. The Laplace mechanism adds noise to a count, the exponential mechanism picks one of several answers, the best one most often, and with randomized response everybody adds the noise on their own, so that nobody has to be trusted.

| | ε = 0.1 | ε = 0.5 | ε = 1 | ε = 2 |
|---|---:|---:|---:|---:|
| Laplace: mean error when counting the 86 patients over 60 | 10.0 | 2.0 | 1.0 | 0.5 |
| Exponential: chance to name the largest age group of the patients | 66% | 99.9% | over 99.9% | over 99.9% |
| Randomized response: mean error of a count among 60,000 | 5,691 | 943 | 391 | 138 |

If everybody trusts one office with the data, a little noise is enough. Without that, the error is about 390 times larger, and only very many people make up for it. The large deployments show both ways:

| | Who adds the noise | ε |
|---|---|---|
| [U.S. Census 2020](https://www.census.gov/newsroom/press-releases/2021/2020-census-key-parameters.html), redistricting data | the Census Bureau, once | 19.61 in total |
| [Apple](https://www.apple.com/privacy/docs/Differential_Privacy_Overview.pdf), popular emoji | every device | 4 for a report, one report a day |
| [Google Chrome](https://arxiv.org/abs/1407.6981), home pages (RAPPOR) | every browser | 0.53 for a report, about 14 million people |

## Files

| File | Section of the paper | What it does |
|---|---|---|
| [`privacy/mechanisms.py`](privacy/mechanisms.py) | 3.2, 3.3, 5.1 | Laplace and exponential mechanism, randomized response |
| [`privacy/dpsgd.py`](privacy/dpsgd.py) | 4.2 | DP-SGD: gradients, clipping, noise, update |
| [`privacy/accountant.py`](privacy/accountant.py) | 4.2 | adds up the privacy that the training has spent |
| [`privacy/attacks.py`](privacy/attacks.py) | 1, 4.1 | re-identification and membership inference |
| [`privacy/data.py`](privacy/data.py) | | the digits and their edge features |
| [`measure.py`](measure.py) | | takes every measurement on this page |

## Run it

```bash
pip install -r requirements.txt
python -m pytest tests       # 16 tests, a few seconds
python measure.py            # everything on this page, about 4 minutes on a laptop with 20 cores
```

The digits (12 MB) are downloaded on first use. With the prepared pictures, the folder `data` takes about 380 MB.

## How it was checked

* **The accounting** gives the published values: ε = 1.26 for the example of Abadi et al., 1.19 and 3.01 for the [tutorial of TensorFlow Privacy](https://github.com/tensorflow/privacy/tree/master/tutorials). In another case the exact ε can be worked out from the full distribution of the privacy loss. It is 2.06 and the accountant says 2.35, so it errs on the safe side.
* **DP-SGD:** the gradients agree with finite differences, and no picture changes the sum of the gradients by more than the limit.
* **The mechanisms** keep their promise: with and without one person, no answer is more than e<sup>ε</sup> times as likely.

## Limits

* It is made for learning, not for real personal data. Noise made from ordinary floating-point numbers can give something away (Mironov, 2012); [OpenDP](https://opendp.org) and the secure mode of [Opacus](https://opacus.ai) take care of that.
* The learning rates were chosen on 10,000 training pictures that were held back. This choice is not included in ε.
* Handwritten digits are easy. On harder data, privacy costs more.
* The attack is a simple one (Yeom et al., 2018). Better ones exist, but none can pass the third row of its table.

## Sources

Dwork et al. 2006 (Laplace mechanism) · McSherry and Talwar 2007 (exponential mechanism) · Warner 1965 and Erlingsson et al. 2014 (randomized response, RAPPOR) · [Abadi et al. 2016](https://arxiv.org/abs/1607.00133) (DP-SGD) · Mironov 2017, Mironov, Talwar and Zhang 2019, Canonne, Kamath and Steinke 2020 (accounting) · [Tramèr and Boneh 2021](https://arxiv.org/abs/2011.11660) (features instead of deep learning) · Dalal and Triggs 2005 (edge features) · Yeom et al. 2018, Kairouz, Oh and Viswanath 2015 (membership attack and its limit) · Data: MNIST (LeCun, Cortes and Burges) and the diabetes data of Efron et al. 2004, as included in scikit-learn.
