class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        // validate arr len
        // nums = [3,4,5,6], target = 7
        // {3: 0, 4:1, 5:2 6:3}
        // 7 - 3 = 4
        // check if 4 is in obj, if it's there, then [0, 1];

        if(nums.length < 2) return [];

        const obj = {};

        for(let i=0; i < nums.length; i++ ) {
            // if(nums[i] in obj) continue;
            const diff = target - nums[i]
            if(diff in obj) {
                return [obj[diff], i];
            } else {
                 obj[nums[i]] = i;
            }
           
        }

        return [];


    }
}
