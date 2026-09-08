class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations) {
        // starts with []
        // str ops - op[i] is the ith
        // int x, + sum of prev scores, D new score double of prev, C inval and remove
        // return sum of all scores after ops

        const scores = [];

        for(let str of operations) {
           if(str === "D") {
                scores.push(scores[scores.length - 1] * 2)
            } else if(str === "+") {
                scores.push(scores[(scores.length - 2)] + scores[(scores.length - 1)]);
            } else if(str === 'C') {
                scores.pop();
            } else {
                scores.push(Number(str))
            }
        }
        let sum = 0;
        for(let score of scores) {
            sum += score;
        }

        return sum;
    }
}
