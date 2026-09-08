class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations) {
       if (operations.length === 0) return 0;

        let sum = [];

        for(let i=0; i <= operations.length; i++) {
            const converted = Number(operations[i])
            if(isNaN(converted) && sum.length !== 0) {
                if(operations[i] === "D"){
                    sum.push(sum[sum.length - 1] * 2)
                }

                if(operations[i] === "C"){
                    sum.pop(sum[sum.length - 1])
                }

                if(operations[i] === "+"){
                    sum.push(sum[sum.length - 1] + sum[sum.length - 2])
                }
            } else if(!isNaN(converted)) {
                sum.push(converted)
            }
        }

        return sum.reduce((val, acc) => val + acc, 0)
        }
}
