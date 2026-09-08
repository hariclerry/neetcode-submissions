class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        // Input: nums = [1,1,1,1,2,2,3,3,3], k = 2

        // Output: [1,3]

        // {1: 4, 2: 2, 3: 3}

        const map = new Map();
        const results = [];

        for(let num of nums) {
            if(!(map.has(num))) {
                map.set(num, 1)
            } else {
            map.set(num,  map.get(num) + 1);        
            }
            
        }

     

      while(k > 0) {
        let max = 0;
        let maxKey;
        for(const [key, value] of map) {
            if(value > max) {
                max = value;
                maxKey = key;
            }
        }
        results.push(maxKey);
        map.delete(maxKey);
        k--
      }

        return results;
    }
}
