/*
    Given an array nums of size n, return the majority element.
    The majority element is the element that appears more than ⌊n / 2⌋ times.
    You may assume that the majority element always exists in the array.
*/

/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function (nums) {
  const ht = {}; //Empty Tally

  for (const num of nums) {
    ht[num] = ht[num] + 1 || 1; //if the value exist the key increments by 1 or if not then it is declared as 1.
  }

  for (const key in ht) {
    if (ht[key] > Math.floor(nums.length / 2)) {
      return parseInt(key); // Use parseInt to convert the string key to an integer.
    }
  }
};
