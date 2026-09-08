class MinStack {
    stack = [];
    constructor() {
    
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        if(typeof val === 'number'){
            this.stack.push(val);;
        } 
      
    }

    /**
     * @return {void}
     */
    pop() {
        if(this.stack.length === 0) return null;

        this.stack.pop();
    }

    /**
     * @return {number}
     */
    top() {
        if(this.stack.length === 0) return null;

        return this.stack[this.stack.length - 1];
    }

    /**
     * @return {number}
     */
    getMin() {
        let min = +Infinity;

        for(let value of this.stack) {
            if(value <= min) {
                min = value;
            }
        }
        return min;
    }
}
