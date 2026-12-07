---
title: Floor plans read by a vision model had extra corners
date: 2026-12-07
tags: [LLM vision, Geometry]
draft: false
---

**Problem:** in a floor-plan import I'm building, you box one room on a PDF or photo and a vision model returns its corners as JSON. On photos, outlines came back with extra corners: a short kink where a wall bent about 10 degrees before a corner, or a small jog part-way down a straight wall.

**Cause:** the model's marks are close but not exact. The cleanup only snapped edges within 8 degrees of level or upright, so a 10-degree kink stayed. And walls are drawn as thick lines with two faces. A mark that jumped from one face to the other made a step about a wall's thickness, bigger than the old drop threshold of 1% of the image diagonal.

**Fix:** both ends. The prompt now says walls are the thick solid lines, door swings and dimension lines aren't walls, and most walls meet at right angles. The cleanup snaps edges within 15 degrees and drops steps shorter than about a wall's thickness. Two tests cover the kink and the jog.

```ts
const SNAP = (15 * Math.PI) / 180; // was 8
let points = square(raw.map((p) => rotate(p, -angle)), size * 0.025); // was 0.01
```
