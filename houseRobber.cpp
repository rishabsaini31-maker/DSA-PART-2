#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

/**
 * Problem: House Robber
 * 
 * Approach: Dynamic Programming (Space Optimized)
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
class Solution {
public:
    int rob(vector<int>& nums) {
        if (nums.empty()) return 0;
        if (nums.size() == 1) return nums[0];
        
        int prev2 = 0; // max money if we rob up to i-2
        int prev1 = 0; // max money if we rob up to i-1
        
        for (int num : nums) {
            int current = max(prev1, prev2 + num);
            prev2 = prev1;
            prev1 = current;
        }
        
        return prev1;
    }
};

int main() {
    Solution sol;
    
    vector<int> houses1 = {1, 2, 3, 1};
    cout << "Max money for [1, 2, 3, 1]: " << sol.rob(houses1) << endl; // Output: 4
    
    vector<int> houses2 = {2, 7, 9, 3, 1};
    cout << "Max money for [2, 7, 9, 3, 1]: " << sol.rob(houses2) << endl; // Output: 12
    
    return 0;
}
