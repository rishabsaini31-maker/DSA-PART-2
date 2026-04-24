/**
 * Problem: House Robber
 * 
 * You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, 
 * the only constraint stopping you from robbing each of them is that adjacent houses have security systems connected 
 * and it will automatically contact the police if two adjacent houses were broken into on the same night.
 * 
 * Given an integer array nums representing the amount of money of each house, 
 * return the maximum amount of money you can rob tonight without alerting the police.
 * 
 * Approach: Dynamic Programming (Space Optimized)
 * Time Complexity: O(n) where n is the number of houses
 * Space Complexity: O(1) as we only use two variables to keep track of previous max values
 * 
 * @param {number[]} nums
 * @return {number}
 */
function rob(nums) {
    if (nums.length === 0) return 0;
    if (nums.length === 1) return nums[0];

    // Initialize two variables to store the maximum money up to the previous two houses
    let prev2 = 0; // Maximum money if we rob up to the house before the previous one
    let prev1 = 0; // Maximum money if we rob up to the previous house

    for (let num of nums) {
        // The max money up to the current house is the max of:
        // 1. Robbing the current house + max money up to prev2
        // 2. Not robbing the current house (so we take prev1)
        let current = Math.max(prev1, prev2 + num);
        
        // Move our pointers forward
        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}

// --- Example Usage ---
const houses1 = [1, 2, 3, 1];
console.log(`Max money for [1, 2, 3, 1]:`, rob(houses1)); // Output: 4

const houses2 = [2, 7, 9, 3, 1];
console.log(`Max money for [2, 7, 9, 3, 1]:`, rob(houses2)); // Output: 12
