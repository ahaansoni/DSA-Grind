/**
 * Day 02 — Two Sum
 * Problem: Given an array of integers and a target, return indices of the
 *          two numbers that add up to the target.
 *
 * Input:  nums = [2, 7, 11, 15], target = 9
 * Output: [0, 1]  → nums[0] + nums[1] = 2 + 7 = 9
 */

// ─── APPROACH 1: Brute Force ──────────────────────────────────────────────────
//
// Check every possible pair using two nested loops.
//
// Time:  O(n²) — for each element, scan all elements after it
// Space: O(1)  — no extra data structure

function twoSumBrute(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
  return "No pair found";
}

console.log("Approach 1 (Brute Force):", twoSumBrute([2, 7, 11, 15], 9));
// Output: [0, 1]

// ─── APPROACH 2: indexOf ─────────────────────────────────────────────────────
//
// For each number, calculate complement = target - nums[i]
// Then use indexOf to find that complement in the array.
//
// LOOKS like O(n) but is actually O(n²) — because indexOf itself
// loops through the array internally. Hidden loop inside a loop.
//
// Time:  O(n²) — disguised, indexOf is O(n) called n times
// Space: O(1)

function twoSumIndexOf(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    const index = nums.indexOf(complement);

    // index !== -1  → complement actually exists in array
    //                 (indexOf returns -1 when value not found)
    //
    // index !== i   → prevents using the same element twice
    //                 Example: nums=[4,5], target=8
    //                 4+4=8 but we can't use index 0 twice
    if (index !== -1 && index !== i) {
      return [i, index];
    }
  }
  return "No pair found";
}

console.log("Approach 2 (indexOf):", twoSumIndexOf([2, 7, 11, 15], 9));
// Output: [0, 1]

// ─── APPROACH 3: HashMap (Best) ───────────────────────────────────────────────
//
// For each number, calculate complement = target - nums[i]
// Check if complement already exists in the map (O(1) lookup)
// If yes → found the pair, return indices
// If no  → store current number with its index in map, move on
//
// The map grows as we iterate — by the time we need a value,
// it's already been stored from a previous iteration.
//
// Time:  O(n)  — single loop, map lookup is O(1)
// Space: O(n)  — map stores up to n elements

function twoSumHashMap(nums, target) {
  const seen = new Map(); // { value: index }

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i]; // fresh every iteration

    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }

    seen.set(nums[i], i);
  }

  return "No pair found";
}

console.log("Approach 3 (HashMap):", twoSumHashMap([2, 7, 11, 15], 9));
// Output: [0, 1]

// ─── WHAT I LEARNED TODAY ────────────────────────────────────────────────────

/**
 * THE indexOf TRAP
 * ─────────────────
 * indexOf looks like a simple one-liner but it hides an O(n) loop inside.
 *
 * Array:  [2, 7, 11, 15]
 * To find value 7 → indexOf scans: index 0... index 1... found. Done.
 * Worst case it scans the entire array = O(n)
 *
 * When you call indexOf inside a for loop:
 *   O(n) loop × O(n) indexOf = O(n²) total
 *
 * Rule: Any time you see a search/find operation inside a loop,
 *       ask yourself — can I use a Map instead?
 *
 *
 * MAP LOOKUP vs ARRAY SEARCH
 * ───────────────────────────
 * Array indexOf:  scans left to right, one by one        → O(n)
 * Map .has():     jumps directly to key like a dictionary → O(1)
 *
 * Array:  [2, 7, 11, 15]  → to find 2, check 0, 1, 2... one by one
 * Map:    { 2:0, 7:1 }    → to find 2, jump straight to key "2". Done.
 *
 *
 * HOW THE HASHMAP SOLUTION THINKS
 * ─────────────────────────────────
 * For every number, ask: "what number do I NEED to hit the target?"
 * That number is the complement = target - nums[i]
 *
 * If I've already seen that complement → I'm done, return both indices
 * If not → remember current number and move on
 *
 * You're not searching forward. You're checking memory of the past.
 *
 * Walk-through with nums = [2, 7, 11, 15], target = 9:
 *
 *   seen = {}
 *   i=0 → nums[0]=2  → complement=7  → 7 not in seen → store {2:0}
 *   i=1 → nums[1]=7  → complement=2  → 2 IS in seen at index 0 → return [0,1] ✅
 *
 *
 * COMPLEXITY COMPARISON
 * ──────────────────────
 * | Approach      | Time  | Space | Notes                        |
 * |---------------|-------|-------|------------------------------|
 * | Brute Force   | O(n²) | O(1)  | Honest but slow              |
 * | indexOf       | O(n²) | O(1)  | Looks fast, hidden O(n) trap |
 * | HashMap       | O(n)  | O(n)  | Best — trade space for speed |
 */
