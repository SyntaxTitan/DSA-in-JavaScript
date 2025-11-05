/*
    Given two strings s and t, return true if t is an anagram of s, and false otherwise.
*/

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function (s, t) {
  if (!s || !t) return false;

  const map = new Map();

  for (let i = 0; i < s.length; i++) {
    const curr = s.charAt(i);
    if (!map.has(curr)) {
      map.set(curr, 1);
    } else {
      map.set(curr, map.get(curr) + 1);
    }
  }

  for (let i = 0; i < t.length; i++) {
    const curr = t.charAt(i);
    if (!map.has(curr)) {
      return false;
    }

    if (map.get(curr) === 1) {
      map.delete(curr);
    } else {
      map.set(curr, map.get(curr) - 1);
    }
  }
  return map.size === 0;
};
