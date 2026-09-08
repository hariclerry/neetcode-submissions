class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        // Input: strs = ["act","pots","tops","cat","stop","hat"]
        // sublists [["act", "cat"], ["pots", "tops", "stop"], ["hat"]]
        // Output: [["hat"],["act", "cat"],["stop", "pots", "tops"]]
        // create an arr for the sublists - [["act"], ["pots"]]
        // 

        if(strs.length < 1) return strs;

        const sublists = [];

        for(let i = 0; i < strs.length; i++) {
            if(sublists.length === 0){
                sublists.push([strs[i]]);
                continue;
            }
            let foundGroup = false;
            for(let j = 0; j < sublists.length; j++) {
                const first = sublists[j][0];
                const sorted1 = [...first].sort().join("");
                const sorted2 = [...strs[i]].sort().join("");
                if(sorted1 === sorted2) {
                    sublists[j].push(strs[i]);
                    foundGroup = true;
                     break;
                }
            }
            if (!foundGroup) {
                sublists.push([strs[i]]);
            }
        }
        return sublists;
    }
}
