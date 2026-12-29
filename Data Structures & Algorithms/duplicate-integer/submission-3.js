class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const lens = nums.length;
        if(lens === 0) return false;

        const obj = {};

        for(let num of nums) {
            if(num in obj) {
                return true
            } else {
                obj[num] = num;
            }
        }

        return false;

    }
}
