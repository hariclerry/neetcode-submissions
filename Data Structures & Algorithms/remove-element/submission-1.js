class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums, val) {

        let i = 0;
        let n = nums.length;
        while (i < n) {
            if (nums[i] === val) {
                // replace current element with the last element
                nums[i] = nums[--n];
                // do NOT increment i – check this new element next
            } else {
                i++;
            }
        }
        return n;
    }
}
