class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    sortColors(nums) {
        const counts = [];

        for(let n of nums) {
            counts[n] =   (counts[n] || 0) + 1;
        }

        let i = 0;

        for(let n=0; n < counts.length; n++ ) {
            for(let j=0; j < counts[n]; j++) {
                nums[i] = n;
                i++;
            }
        }
        return nums;
    }

}
