---
title: my first putnam
date: '2026-12-13'
description: or, how i failed a really long math test
publish: True
---

# intro

on december 5th, 2026, i sat and took the 87th william lowell putnam mathematical competition. now, this was a very hectic day. in fact, i didn't even really remember signing up to the take the putnam. before i even woke up, my day was already double booked. from 1pm - 2pm, i had to go to a [CS SAIL](https://sail.cs.illinois.edu/) meeting, while simultaneously attending session b of putnam. then, right after the test, i had to go meet with [jaseer](https://www.jaseer.com/) and tejas to win the [neurohack hackathon](https://neurohack-fall-2026.devpost.com/)(which we unfortunately lost 🥲). i ended up skipping session B. however, i did get to do all of A, C, and D! each session has 3 question each, and you get 90 minutes to write your solutions in each session.

i wiffed a calc question(A3), ended up overthinking and undercounting(A1), and was just plain lost for most of these questions. i ultimately only submitted one solution for C1. in this blog post, i will go over my approach for this. my proof ended up being 3 pages(i overexplained for sure), so i'll keep it brief here. i walked in with no preperation, and was basically expecting a 0 on this. so, getting the solution to one problem made me very happy! let's begin.

# The Problem(C1)

Find the number of ordered quintuples $(a, b, c, d, e)$ of (not necessarily distinct) integers in $\{-100, -99, ..., 99, 100\}$ such that

$$
(2!)^2 (3!)^b (4!)^c (5!)^d (6!)^3 = 1
$$

# The Solution

First, we expand out all factorials and exponents as follows:

$$
(2!)^2 (3!)^b (4!)^c (5!)^d (6!)^3 = 
$$

$$
(2 * 1)^a (3 * 2 * 1)^b (4 * 3 * 2 * 1)^c (5 * 4 * 3 * 2 * 1)^d (6 * 5 * 4 * 3 * 2 * 1)^e = 1
$$

$$
(2 )^a (3 * 2 )^b (4 * 3 * 2 )^c (5 * 4 * 3 * 2 )^d (6 * 5 * 4 * 3 * 2 )^e = 1
$$

$$
(2)^a (3 * 2 )^b (3 * 2^3 )^c (5 * 3 * 2^3 )^d (5 * 3^2 * 2^4 )^e = 1
$$

$$
(2)^a (3 * 2 )^b (3 * 2^3 )^c (5 * 3 * 2^3 )^d (5 * 3^2 * 2^4 )^e = 1
$$

$$
2^{a+b+3c+3d+4e} \cdot 3^{b+c+d+2e} \cdot 5^{d+e} = 1
$$

From here, we know that $1 = 2^0 \cdot 3^0 \cdot 5^0$. So, clearly the exponents of 2, 3, and 5 must be equal to 0. We can use this to create a system of equations.

$$
\begin{align*}
  \begin{cases} 
  a + b + 3c + 3d + 4e = 0 \\
  b+c+d+2e = 0 \\
  d+e=0
  \end{cases}
  &\iff
  \begin{cases} 
  a = -(b + 3c + 3d + 4e) \\
  b = -(c+d+2e) \\
  d=-e
  \end{cases} \\
  &\iff
  \begin{cases} 
  a = -(b + 3c + 3d + 4e) \\
  b = -(c+e) \\
  d=-e
  \end{cases} \\
  &\iff
  \begin{cases} 
  a = -2c \\
  b = -(c+e) \\
  d=-e
  \end{cases}
\end{align*}
$$

We note that $c, e$ are free variables, and $a, b, d$ are pivot variables. So, it's easier to express $a, b, d$ in terms of $c, e$. Now, we know that all variables must be integers in range $[-100, 100]$ as given by the problem statement. So, bounding all variables:

$$
\begin{align*}
  \begin{cases} 
  -100 \leq a \leq 100 \\
  -100 \leq b \leq 100 \\
  -100 \leq c \leq 100 \\
  -100 \leq d \leq 100 \\
  -100 \leq e \leq 100 \\
  \end{cases}
  &\iff
  \begin{cases} 
  -100 \leq -2c \leq 100 \\
  -100 \leq -(c+e) \leq 100 \\
  -100 \leq c \leq 100 \\
  -100 \leq -e \leq 100 \\
  -100 \leq e \leq 100 \\
  \end{cases} \\
  &\iff
  \begin{cases} 
  -50 \leq c \leq 50 \\
  -100 \leq c+e \leq 100 \\
  -100 \leq e \leq 100 \\
  \end{cases} \\
\end{align*}
$$

We can actually see that if we plot these two variables against each other, they enclose a finite region. All the lattice points within this region(and on the border) will be a unique $(c, e)$ pair, and since $a, b, d$ rely on the values of $(c, e)$, they also correspond to a distinct quintuple $(a,b,c,d,e)$.

```
side note: in the putnam exam, i actually drew this shaded region, with e on the y-axis and c on the x-axis. this was for visualization. i'm too lazy to re-draw it, so here's a picture from desmos.

https://www.desmos.com/calculator/mxjvmbyxzc

the full line(generated with help of ai) for the last inequality is:
\max(-50, -100 - x) \le y \le \min(50, 100 - x) \left\{-100 \le x \le 100\right\}
```
![https://www.desmos.com/calculator/mxjvmbyxzc](/blog/my-first-putnam/graph-image.png)

Now, we must calculate the number of lattice points within the region and on the border. To do this, we can consider each value of $c$, and the number of possible $e$ values there are. Starting from $c = -50$ and sliding towards $c=50$, we add up all the counts. As evidenced by the graph, this looks something like:

$$
151 + 152 + 153 + ... 199 + 200 + 201 + 200 + 199 + ... + 153 + 152 + 151 
$$

$$
\iff \sum_{i=151}^{200} i + 201 + \sum_{i=151}^{200} i
$$

$$
\iff 2 * \sum_{i=151}^{200} i + 201
$$

$$
\iff 2 *( \sum_{i=0}^{200} i -  \sum_{i=0}^{150} i) + 201
$$

$$
\iff 2 *( \frac{200 * 201}{2} -  \frac{150 * 151}{2}) + 201
$$

$$
\iff 200 * 201-  150 * 151 + 201
$$

$$
\iff 40200-  22650 + 201
$$

$$
\iff 17751
$$

And so, our final solution is $17,751$ quintuples exist.

$\square$

# conclusion

i definitely over explained too many parts. if you check on the [solution pdf](https://kskedlaya.org/putnam-archive/2026s.pdf), they were very brief in their explanation. however, i was aiming for as many points as possible, so you can never be too safe. i definitely look forward to next years putnam, where i can hopefully solve a bunch more problems. thank you for reading this blog post!