---
name: Priya Natarajan
github: pnatarajan
date: 2026-12-18
sample: true
---

Has anyone put a RegCCRF output layer on a transformer encoder for a formal-language task? Bounded-depth Dyck or parity would be natural, since both are regular. The constraint guarantees well-formed outputs, but I'm more curious whether constrained training changes what the encoder learns, compared with constraining only at decoding. The synthetic experiments in Section 6 look like a good starting point.
