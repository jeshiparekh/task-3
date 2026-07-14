/**
 * Calculator Class - Core Calculator Logic
 * Handles all mathematical operations and state management
 */

class Calculator {
    /**
     * Initialize calculator with empty operands and operator
     */
    constructor() {
        this.previousOperand = '';
        this.currentOperand = '';
        this.operation = null;
        this.history = this.loadHistory();
    }

    /**
     * Clear all calculator state
     */
    clear() {
        this.previousOperand = '';
        this.currentOperand = '';
        this.operation = null;
    }

    /**
     * Delete the last character from current operand
     */
    delete() {
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
    }

    /**
     * Add a number or decimal point to current operand
     * @param {string} number - The number or decimal point to add
     */
    appendNumber(number) {
        // Prevent multiple decimal points
        if (number === '.' && this.currentOperand.includes('.')) return;
        
        // Prevent leading zeros
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number.toString();
        } else {
            this.currentOperand = this.currentOperand.toString() + number.toString();
        }
    }

    /**
     * Set the operation and move current operand to previous
     * @param {string} operation - The mathematical operation (+, -, ×, ÷)
     */
    chooseOperation(operation) {
        // If no current operand, don't set operation
        if (this.currentOperand === '') return;
        
        // If both operands exist, calculate the result first
        if (this.previousOperand !== '') {
            this.compute();
        }
        
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    /**
     * Calculate percentage of current operand
     */
    calculatePercentage() {
        if (this.currentOperand === '') return;
        
        const current = parseFloat(this.currentOperand);
        this.currentOperand = (current / 100).toString();
    }

    /**
     * Perform the calculation based on operation
     * @returns {number} The result of the calculation
     */
    compute() {
        let computation;
        
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        
        // If either operand is not a valid number, return
        if (isNaN(prev) || isNaN(current)) return;
        
        // Perform calculation based on operation
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                // Prevent division by zero
                if (current === 0) {
                    alert('Cannot divide by zero!');
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }
        
        // Format the result to avoid floating point errors
        this.currentOperand = this.formatResult(computation).toString();
        this.operation = null;
        this.previousOperand = '';
        
        // Add to history
        this.addToHistory(`${prev} ${this.operation || ''} ${current} = ${this.currentOperand}`);
        
        return computation;
    }

    /**
     * Format result to avoid floating point precision issues
     * @param {number} value - The value to format
     * @returns {number} The formatted value
     */
    formatResult(value) {
        // Round to 10 decimal places to avoid floating point errors
        return Math.round(value * 10000000000) / 10000000000;
    }

    /**
     * Get the display value for current operand
     * @returns {string} The formatted current operand
     */
    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        
        let integerDisplay;
        
        // Format integer part with thousand separators
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', {
                maximumFractionDigits: 0
            });
        }
        
        // Combine with decimal part
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    /**
     * Add calculation to history
     * @param {string} calculation - The calculation string to add
     */
    addToHistory(calculation) {
        this.history.unshift(calculation);
        
        // Keep only last 50 calculations
        if (this.history.length > 50) {
            this.history.pop();
        }
        
        this.saveHistory();
    }

    /**
     * Clear all history
     */
    clearHistory() {
        this.history = [];
        this.saveHistory();
    }

    /**
     * Save history to localStorage
     */
    saveHistory() {
        localStorage.setItem('calculatorHistory', JSON.stringify(this.history));
    }

    /**
     * Load history from localStorage
     * @returns {array} The loaded history
     */
    loadHistory() {
        const saved = localStorage.getItem('calculatorHistory');
        return saved ? JSON.parse(saved) : [];
    }

    /**
     * Get the current history
     * @returns {array} The history array
     */
    getHistory() {
        return this.history;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Calculator;
}
