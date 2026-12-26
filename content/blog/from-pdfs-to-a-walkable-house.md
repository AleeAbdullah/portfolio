---
title: From five PDFs to a house I could walk through
date: 2026-11-20
summary: Our architect sent the house drawings as PDFs, so my agents and I turned them into a walkable 3D model in Pascal. Claude read the vector lines straight out of the PDFs and asked me about the places where the drawings disagreed. That model became the base for Room Styler, which restyles a room while its walls, windows and furniture stay put.
tags: [AI agents, 3D, Claude]
draft: false
cover: roof
---

Our architect sent the house drawings as five PDFs. That's normal; the CAD files usually stay with the architect. But I wanted to walk through the house before it's built, and you can't walk through a PDF.

This post covers how my agents and I got from those PDFs to a 3D house I can walk around in, and what I'm building on top of it now.

![The finished model from the street, in the Pascal editor](/uploads/pdfs-to-a-walkable-house/street-front.jpg)

## Fifteen minutes on tools

We started with a plan. The first 15 minutes were just back and forth on tools: Blender, SketchUp, something else? We landed on Pascal, an open source 3D home editor that agents can drive directly over MCP. That mattered more than anything else on the list, because it meant the agent could build walls and place doors itself instead of describing them to me.

The work split naturally. Claude did the heavy lifting: planning, reading the drawings and building the house. Codex picked up grunt work like laying out walls, plus some of the reviewing.

Most of it happened from my phone over remote access. Send a message, pocket the phone, come back to a new floor.

## Reading drawings that aren't pictures

Architectural PDFs look like images, but under the hood they're lines and text. So instead of tracing anything, Claude wrote a PDF reader in plain Python with nothing installed. From the Building Control sheet alone it pulled 123,350 line segments and 1,446 text labels in about 3.5 seconds.

Scale was the next problem. The approved sheet has one scale for the whole page, and Claude worked it out from wall faces it could measure. The architect's floor plans were harder. They're marked "not to scale", and each page is drawn at its own scale. So it calibrated every page separately against about 25 wall faces and landed within 0.05%. I'm not sure I would have thought of that.

About 5 to 6 hours in, the interior was done up to the first floor and I was walking through it.

## It asked, but not often

It rarely stopped to ask me anything, maybe a handful of times over the whole build. When it did, the questions were good. "Bathroom window is drawn 30 inches wide, the size table says 36. Which one wins?" Drawings this size always have a few of those, and I'd rather find them on a screen than on site.

## The slow part

The first pass wasn't right, and I didn't expect it to be. The next stretch was the two of us going room by room, with the model laid over the approved drawing and the architect's plan. The model is grey, the approved drawing red, the architect's plan teal.

![The ground floor model laid over both sets of drawings, mirrored, with labels removed](/uploads/pdfs-to-a-walkable-house/plan-overlay.jpg)

Doors that swung into furniture, railings missing along open edges, a wall a few inches off. Small stuff, all of it cheaper to fix on a screen than after the concrete is poured.

Where it stands: 4 levels, 197 walls, 52 windows, 46 doors, 7 staircases and 437 pieces of furniture.

![The ground floor as a cutaway in Pascal](/uploads/pdfs-to-a-walkable-house/ground-floor-cutaway.jpg)

Last week it learned to export to SketchUp. So now I can send the architect a 3D model, instead of the other way round.

## Then the obvious question

Once the house existed in 3D, the next question was what each room would actually look like.

Image models are good at pretty rooms and bad at yours. Ask one to "make my living room modern" and you get a lovely room that isn't yours anymore. A window has moved, and the sofa is on the wrong wall.

So I'm building Room Styler. You add a room from a phone photo, from a 3D model, or by drawing it yourself in about two minutes. The builder shows the plan next to live 3D views and complains in plain words when something doesn't fit: "Armchair is in the way of a door."

![The Room Styler builder: a plan on the left, live 3D views on the right, and its warnings below](/uploads/pdfs-to-a-walkable-house/room-builder.jpg)

Then you pick a style you like. Room shape, ceiling height, windows, doors and where the furniture sits stay locked. Finishes, furniture design, lighting and styling are what change.

![A drawn room in plain 3D next to the same room restyled](/uploads/pdfs-to-a-walkable-house/lounge-before-after.jpg)

The part that makes it work is the prompt. Before the image model runs, Claude studies the room and writes the prompt itself, naming every window and door by where it sits in each view, so the image model has nothing left to guess.

What I'm aiming for: your own room, at its real size, in two or three styles side by side, before anyone buys a sofa.

It's still in development. I'll share updates as it comes together.
