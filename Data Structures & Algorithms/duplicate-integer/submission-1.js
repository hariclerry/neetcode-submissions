class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        // [1,2,3,3]
        // 3
        // validate
        // iterate nums 1st for loop
        // second for loop inside first loop which checks for any number that is equals to first
        // On2
        // second solution optimatised
        // create an object to store values and their frequency
        // map over the object to check if a number frequency appears more than once, if so then i return true else i return false
        // solution would use set

        const obj = {};

        for(let num of nums) {
            if(num in obj) {
                obj[num] =   obj[num] + 1;
            } else {
                obj[num] = 1;
            }
        } 

        for (let key in obj) {
            if(obj[key] > 1) return true
        }

        return false;
    }
}
