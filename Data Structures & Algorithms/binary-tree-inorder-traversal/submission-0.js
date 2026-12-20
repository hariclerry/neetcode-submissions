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
     * @return {number[]}
     */
    inorderTraversal(root) {
        let arr = [];
        if(root === null) return arr;

        arr.push(...this.inorderTraversal(root.left));
        arr.push(root.val);
        arr.push(...this.inorderTraversal(root.right));
        return arr;
    }
}