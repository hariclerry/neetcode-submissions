class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums, val) {

        let k = nums.length - 1;
        let len = nums.length - 1;

        for(let i=len; i >= 0; i--) {
            if(nums[i] === val){
                if(i === k) {
                  nums[i] = '_';
                } else {
                    const temp = nums[k];
                    nums[i] = temp
                    nums[k] = '_';
                }
                k--;
            } 
        }
       return k + 1; 
    }
}
