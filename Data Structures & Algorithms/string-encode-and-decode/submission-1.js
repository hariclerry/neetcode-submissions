class Solution {

  
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let encodedStr = "";
        for (const s of strs) {
            // Append length + separator + the actual string
            encodedStr += s.length + "#" + s;
        }
        return encodedStr;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const decodedStrs = [];
        let i = 0;

        while (i < str.length) {
            // Find the separator after the length digits
            let j = i;
            while (str[j] !== "#") {
                j++;
            }

            // Extract the length of the next string
            const length = parseInt(str.substring(i, j), 10);
            
            // Move pointer past the '#' character
            i = j + 1;

            // Extract the actual string using the parsed length
            const substr = str.substring(i, i + length);
            decodedStrs.push(substr);

            // Move the pointer to the start of the next chunk
            i += length;
        }

        return decodedStrs;
    }
}
