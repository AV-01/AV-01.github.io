---
title: My First Putnam
date: '2026-12-13'
description: or, how i failed a really long math test
publish: True
---

# Introduction

I took my first Putnam Exam this year, and I didn't do nearly enough preperation. However, I was blessed that this easy problem came up! I'm very happy that I was able to solve a problem, and I found the problem interesting. Here is my solution for Problem C1 from the 87th William Lowell Putnam Mathematical Competition!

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

We can plot all values of $e$ and $c$, with $e$ on the y-axis and $c$ on the x-axis, while respecting the inequalities.

https://www.desmos.com/calculator/mxjvmbyxzc

![putnam-graph-image](/blog/my-first-putnam/graph-image.png)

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