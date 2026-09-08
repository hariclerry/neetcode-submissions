class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        if(s.length === 1) return false;

        const closeObj = {
            ')': '(',
            ']': '[',
            '}': '{',
        }

        const stack = [];

        for(let char of s) {
            if(closeObj[char]) { 
                if(stack.length > 0 && stack[stack.length - 1] ===   closeObj[char]) {
                    stack.pop();
                } else {
                   return false;
                }
            } else {
                stack.push(char)
            }
        }
        return stack.length === 0;
    }
}
