# dsa-grind 🧠

One problem every day. No skipping. No excuses.

This repo tracks my daily coding practice — solutions, complexity analysis, and key learnings documented as I go. Started June 2026.

---

## Structure

```
dsa-grind/
├── week-01/
│   ├── day-01-group-anagrams.js
│   └── ...
├── week-02/
│   └── ...
└── README.md
```

Each file contains:

- The solution
- Approach comment
- Time & space complexity
- Key concepts learned that day

---

## Progress Log

| Day | Problem        | Approach             | Time         | Space  |
| --- | -------------- | -------------------- | ------------ | ------ |
| 01  | Group Anagrams | Sort + HashMap       | O(n·k log k) | O(n·k) |
| 02  | Two Sum        | HashMap (complement) | O(n)         | O(n)   |

---

## Concepts Encountered

- **Iterator vs Array** — `Map.values()` returns a `MapIterator`, not an array. Use `Array.from()` to convert. Iterators are lazy (one value at a time) — useful for large data, Kafka consumers, Node.js streams.

---

## Stack

JavaScript (Node.js) · DSA · System Design · Backend Patterns

---

> Consistency beats intensity. One problem a day = 365 problems a year.
