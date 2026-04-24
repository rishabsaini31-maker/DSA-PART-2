def rob(nums):
    """
    Problem: House Robber
    
    Determine the maximum amount of money you can rob tonight without alerting the police.
    
    Approach: Dynamic Programming (Space Optimized)
    Time Complexity: O(n)
    Space Complexity: O(1)
    """
    if not nums:
        return 0
    if len(nums) == 1:
        return nums[0]
        
    prev2 = 0 # max money if we rob up to i-2
    prev1 = 0 # max money if we rob up to i-1
    
    for num in nums:
        current = max(prev1, prev2 + num)
        prev2 = prev1
        prev1 = current
        
    return prev1

if __name__ == "__main__":
    houses1 = [1, 2, 3, 1]
    print(f"Max money for [1, 2, 3, 1]: {rob(houses1)}") # Output: 4
    
    houses2 = [2, 7, 9, 3, 1]
    print(f"Max money for [2, 7, 9, 3, 1]: {rob(houses2)}") # Output: 12
