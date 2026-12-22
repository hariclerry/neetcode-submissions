/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[][]}
     */
    levelOrder(root) {
         if (!root) return [];

        const queue = [root];
        const results = [];
      
        while(queue.length > 0) {
            let len = queue.length;
            const level = [];
            for(let i=0; i < len; i++){
                const cur = queue.shift();
                level.push(cur.val);
               
                if(cur.left) {
                    queue.push(cur.left);
                }
                if(cur.right) {
                    queue.push(cur.right);
                }
            }
            results.push(level);
        }

        return results;
    }
}