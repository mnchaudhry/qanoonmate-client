# File size

Keep a file under about 300 lines. When it grows past that, split by responsibility: a colocated hook, a `*.utils.ts`, or a second module.

A single cohesive module may stay longer when splitting would scatter one unit that readers need whole.
