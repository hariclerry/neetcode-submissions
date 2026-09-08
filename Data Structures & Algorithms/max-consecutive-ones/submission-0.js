class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let count = 0;

        for(let i=0; i<nums.length; i++) {
            let tempCount = 0;

            if(nums[i] === 0) continue;

            while(nums[i] === 1 && i<nums.length){
                tempCount++;
                i++;
            }

            if(tempCount > count) {
                count = tempCount;
            }
        }

        return count;
    }
}
