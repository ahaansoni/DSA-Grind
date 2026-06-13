/**
 * Day 01 — Group Anagrams
 * Problem: Given an array of strings, group all anagrams together.
 *
 * Approach: Sort each string to generate a common key for anagram groups.
 *           Use a HashMap (Map) to bucket strings by that key.
 *
 * Time Complexity:  O(n * k log k) — n strings, each sorted in k log k
 * Space Complexity: O(n * k)       — storing all strings in the map
 */

function groupAnagrams(strs) {
  const anagramMap = new Map();

  for (const str of strs) {
    const key = str.split("").sort().join("");

    if (!anagramMap.has(key)) {
      anagramMap.set(key, []);
    }

    anagramMap.get(key).push(str);
  }

  // NOTE: Map.values() returns a MapIterator — NOT a plain array.
  // You cannot index it, .map() it, or .filter() it directly.
  // Array.from() converts the iterator into a real array by calling
  // .next() internally until done:true, collecting each value.
  return Array.from(anagramMap.values());
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
// Output: [["eat","tea","ate"], ["tan","nat"], ["bat"]]

// ─── WHAT I LEARNED TODAY ────────────────────────────────────────────────────

/**
 * ITERATOR OBJECT
 * ───────────────
 * An iterator is an object that returns values one at a time via .next().
 * Each call to .next() returns: { value: <something>, done: false | true }
 * When done is true, the sequence is exhausted.
 *
 * Example:
 *   const iter = map.values();
 *   iter.next(); // { value: ["eat","tea"], done: false }
 *   iter.next(); // { value: ["tan","nat"], done: false }
 *   iter.next(); // { value: undefined,     done: true  }
 *
 * WHY ITERATOR ≠ ARRAY
 * ─────────────────────
 * | Feature          | Iterator | Array |
 * |------------------|----------|-------|
 * | Index access     |    ❌    |  ✅   |
 * | .map()/.filter() |    ❌    |  ✅   |
 * | .length          |    ❌    |  ✅   |
 * | Memory usage     |   Lazy   | Eager |
 *
 * WHY ITERATOR IS USEFUL IN REAL BACKEND CODE
 * ─────────────────────────────────────────────
 * Iterators shine when dealing with large data — you process one chunk
 * at a time instead of loading everything into memory.
 *
 * Real examples:
 *   - Reading a large log file line by line (readline + createReadStream)
 *   - Consuming Kafka messages one at a time
 *   - Node.js Streams — same iterator pattern under the hood
 *   - Paginated DB queries — fetch next page only when needed
 *
 * HOW Array.from() FIXES IT
 * ──────────────────────────
 * Array.from() internally does this:
 *
 *   const result = [];
 *   let next = iter.next();
 *   while (!next.done) {
 *     result.push(next.value);
 *     next = iter.next();
 *   }
 *   return result;
 *
 * It drains the iterator and gives back a plain array you can actually use.
 */
