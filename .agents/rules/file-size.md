# File size

Keep a file under roughly 300 lines. When it grows past that, split by responsibility: a colocated hook, a `.utils.ts`, or a second component folder.

A single cohesive module may stay longer when splitting would scatter one job. That is the exception.
