---
title: the math behind rubiks cubes
date: '2026-12-17'
description: or, my CS 173 honors final presentation
publish: False
---

# Introduction
For my [CS 173 honors class](https://cs173.tech/), I had to give a presentation 15-30 minutes long on any math topic I wanted to. The instructions were to keep it related to topics already discussed in class. So, my fellow classmates gave very interesting talks on a breadth of topics, all of which i note here:
- p-adic numbers
- gosper's algorithim, falling and rising powers
- Tree(3)
- chinese remainder theorem and recursion in first order logic
- Arrow's Impossibility Theorem
- model synthesis and waveform collapse
- homotopy of paths in robotics
- graph coloring in c++ compilation

I chose to give my talk on the mathematics behind rubik's cubes, specifically on deriving the total number of legal states occupiable. i'm going to figure out a cooler way to say that. my idea was to connect heavily to combinatorics, set theory, and group theory. it was maybe too ambitious for a short talk, and i should've scoped better, as in the end i ended going over time. anyways let's get started with this blog post.

# Opening

So, my talk is going to be on Rubik's Cubes. Specifically, we're going to try and derive the number of [:valid states](#valid_states) a rubiks cube can hold. we will do this without any [:computers](#no_computers)(maybe a calculator is fine, but not necessary).

At first, we may think there are an infinite amount. However, we can quickly dismiss this. The cube has a finite amount of pieces, and can therefore be arranged a finite amount of ways. It must be some finite number, even if that number is very big.

It turns out, that number does exist! It is:

$43,252,003,274,489,856,000$ (43 quintillion)

But how can we even start deriving such a number? The basic roadmap for this is going to span across 5 parts:

- Part 1: Anatomy of a Cube
- Part 2: Formal Cube Definition
- Part 3: Assembly of the Cube
- Part 4: Moves and Group Theory
- Part 5: Final Derivation

Ideally, it will take about 5-6 minutes to read and digest each part, and will make for a light read.

# Part 1: Anatomy of a Cube

So, what is a Rubik's Cube? Here's a quick drawing for reference.

![rubiks-cube-svg](/blog/the-math-behind-rubiks-cubes/RubiksCube.svg)


Now, although it's tempting to think of it as a collection of stickers arranged in a certain way, it's actually better to think of it as a smaller collection of "cubies." If you dissassemble a cube, you can actually see there are 3 types of cubies:
- 6 center cubies
- 12 edge cubies
- 8 corner cubies

Center faces only show 1 color, edge cubies show 2 colors, and corner cubies show 3 colors. In total, that's [:26 cubies](#why_26). Here, I have labelled the drawing so that you can see examples of each cubie.

<!-- ![rubiks-cube-labelled-svg](/blog/the-math-behind-rubiks-cubes/RubiksLabelled.svg)

![rubiks-cube-labelled-dark-svg](/blog/the-math-behind-rubiks-cubes/DarkRubiksLabelled.svg) -->

<div class="theme-pair">
  <img class="theme-light" src="/blog/the-math-behind-rubiks-cubes/RubiksLabelled.svg" alt="rubiks-cube-labelled-svg">
  <img class="theme-dark" src="/blog/the-math-behind-rubiks-cubes/DarkRubiksLabelled.svg" alt="rubiks-cube-labelled-dark-svg">
</div>

If this idea of a Rubik's cube is still hard to understand, I reccomend playing around with [:this simulation](#cube_simulation) for a little bit. You can see the core of the cube, as well as just the edge or corner [:cubies](#cubie_vs_cubelet).

## :x cube_simulation

<iframe src="https://iamthecu.be/" title="Interactive Rubik's Cube Explorer" loading="lazy" sandbox="allow-scripts" style="width: 100%; height: 520px; border: 0;"></iframe>

Cube Explorer by [Stewart Smith](https://stewartsmith.io/). You can also [open the simulation in its own tab](https://iamthecu.be/).

## :x valid_states

I think it's important to solidify what this idea means. Right now, we'll have an informal definition, and then we'll formalize it later. Basically, a cube state is just a snapshot of where all the colors are on a rubiks cube are. A valid state is any cube state we can get to by twisting and turning the faces of the cube.

## :x no_computers

Originally, I was going to have this talk to be about deriving [:God's Number](https://en.wikipedia.org/wiki/God%27s_algorithm), which is basically the maximum amount of moves that a Rubik's Cube can be solved in optimally. I ended up reading some great papers(most of which were from [cube20.org](https://cube20.org/)), and I had a pretty good conceptual understanding. However, I felt like this was too "computer sciencey" for a math class. Still, definitely a very interesting topic!

## :x why_26

At first, we may expect 27 cubies. After all, a Rubik's cube is a 3x3x3, and a 3x3x3 needs 27 blocks. However, the cube is actually "hollow!" So, there's no piece in the center. 

## :x cubie_vs_cubelet

This is a small tangent, and I may delete this later. You might notice on the website I linked, [https://iamthecu.be/](https://iamthecu.be/), that they refer to "cubelets." These are the same thing as our defined cubies. I read a lot of papers before writing, and one source I examined was from Christoph Bandelow, where he refers to them as cubies. So I'm going with his word.