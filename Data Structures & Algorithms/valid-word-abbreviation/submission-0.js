class Solution {
    /**
     * @param {string} word
     * @param {string} abbr
     * @return {boolean}
     */
    validWordAbbreviation(word, abbr) {
        function isNumeric(str) {
            return typeof str === 'string' && str.trim() !== '' && !isNaN(Number(str));
        }

        let abb = 0;
        let wd = 0;
        
        while(wd < word.length && abb < abbr.length) {
            let count = 0;
            if(!(isNumeric(abbr[abb]))) {
                if(abbr[abb] !== word[wd]){
                    return false;
                }
                abb++;
                wd++;
            } else {
                while(abb < abbr.length && isNumeric(abbr[abb])){
                    count = count * 10 + parseInt(abbr[abb]);

                    if(count === 0) return false;

                    abb++;
                }
                wd += count;
            }
        }
        return abbr.length === abb && word.length === wd;
    }
}
