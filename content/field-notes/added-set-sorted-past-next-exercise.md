---
title: An added set could sort past the next exercise
date: 2026-12-28
tags: [FitKraft, SQLite]
draft: false
---

**Problem:** in a FitKraft plan workout, a set you add shares its position with the set before it, and a swap can leave two or three exercises at one position. After two swaps, going back to the first exercise and adding a set could move it behind the next one.

**Cause:** sets sort by position, then warm-ups first, then by id, and ids are random UUIDs. A new set's id only had to sort after the set it followed. First it was redrawn until one did, then it was that id plus one in the first eight hex digits. Neither looked at what came next at that position, so the new id could land past the next exercise's sets too.

**Fix:** look up the next id at that position and take the midpoint of the two, using the first twelve hex digits. The rest stays random. With nothing after it, the upper bound is all fs.

```ts
const digits = (id = 'ffffffff-ffff') =>
  parseInt(id.slice(0, 8) + id.slice(9, 13), 16);
const place = Math.floor((digits(set.id) + digits(next?.id)) / 2)
  .toString(16)
  .padStart(12, '0');
return `${place.slice(0, 8)}-${place.slice(8)}${newId().slice(13)}`;
```
