class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        // s = "jar", t = "jam" 
        // create an obj and store first str frequency
        // check for char of second str in the obj, if it's not there, return false
        // else we decrement the char count and continue, if all characters are there, then break 
        // out of the loop and return true;
        if (s.length !== t.length) return false;
        
        const frequency = {};

        for(let char of s) {
            frequency[char] =  (frequency[char] || 0 ) +  1;
        }

        for (let char of t) {
            if(!(char in frequency) ||  frequency[char] === 0) {
                return false;
            } else {
                frequency[char]--;

            }
        }

        return true;
    }

}
