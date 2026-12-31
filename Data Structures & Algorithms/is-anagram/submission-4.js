class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const obj = {};

        for(let char of s){
            obj[char] = (obj[char] || 0) + 1;
        };
        for(let char of t) {
            if(obj[char] && obj[char] !== 0){
                obj[char]--;
            } else {
                return false
            }
        }

        for(let key in obj) {
            if(obj[key] > 0) {
                return false;
            }
        }

        return true;
    }
}
