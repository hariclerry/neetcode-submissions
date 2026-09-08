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
        let index = -1;

        for(let str of operations) {
            let num = Number(str);
            if(!Number.isNaN(num)) {
                scores.push(num)
                index++;
            } else if(str === "D") {
                scores.push(scores[index] * 2)
                index++;
            } else if(str === "+") {
                scores.push(scores[index - 1] + scores[index]);
                index++
            } else {
                scores.pop();
                index--;
            }
        }
        let sum = 0;
        for(let score of scores) {
            sum += score;
        }

        return sum;
    }
}
