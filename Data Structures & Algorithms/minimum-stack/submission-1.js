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
            const currentMin = this.stack.length === 0 
        ? val 
        : Math.min(val, this.getMin());

      this.stack.push({ val: val, min: currentMin });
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

        return this.stack[this.stack.length - 1].val;
    }

    /**
     * @return {number}
     */
    getMin() {
        if (this.stack.length === 0) return null;
        
        return this.stack[this.stack.length - 1].min;
    }
}
