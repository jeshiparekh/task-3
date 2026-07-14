/**
 * App.js - DOM Manipulation and Event Handling
 * Manages user interface interactions and updates
 */

// Initialize Calculator instance
const calculator = new Calculator();

// DOM Elements
const previousOperandElement = document.getElementById('previousOperand');
const currentOperandElement = document.getElementById('currentOperand');
const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const actionButtons = document.querySelectorAll('[data-action]');
const themeToggle = document.getElementById('themeToggle');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

/**
 * Update the display with current calculator state
 */
function updateDisplay() {
    // Display current operand with formatting
    currentOperandElement.innerText = calculator.getDisplayNumber(calculator.currentOperand) || '0';
    
    // Display previous operand with operation if exists
    if (calculator.operation != null) {
        previousOperandElement.innerText = 
            `${calculator.getDisplayNumber(calculator.previousOperand)} ${calculator.operation}`;
    } else {
        previousOperandElement.innerText = '';
    }
}

/**
 * Update the history panel display
 */
function updateHistory() {
    const history = calculator.getHistory();
    
    if (history.length === 0) {
        historyList.innerHTML = '<p class="history-empty">No calculations yet</p>';
        return;
    }
    
    historyList.innerHTML = history.map((item, index) => `
        <div class="history-item" data-index="${index}" title="Click to reuse">
            ${item}
        </div>
    `).join('');
    
    // Add click listeners to history items
    document.querySelectorAll('.history-item').forEach(item => {
        item.addEventListener('click', () => {
            // Extract the result from history item
            const calculation = item.textContent;
            const result = calculation.split('=')[1]?.trim();
            if (result) {
                calculator.currentOperand = result;
                updateDisplay();
            }
        });
    });
}

/**
 * Handle number button clicks
 */
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.dataset.number);
        updateDisplay();
    });
});

/**
 * Handle operator button clicks
 */
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.dataset.operator);
        updateDisplay();
    });
});

/**
 * Handle action buttons (AC, DEL, %)
 */
actionButtons.forEach(button => {
    button.addEventListener('click', () => {
        const action = button.dataset.action;
        
        switch (action) {
            case 'clear':
                calculator.clear();
                break;
            case 'delete':
                calculator.delete();
                break;
            case 'percent':
                calculator.calculatePercentage();
                break;
            case 'equals':
                calculator.compute();
                updateHistory();
                break;
        }
        
        updateDisplay();
    });
});

/**
 * Handle theme toggle
 */
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    
    // Save theme preference
    const isDarkTheme = document.body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDarkTheme ? 'dark' : 'light');
    
    // Update icon
    themeToggle.querySelector('.theme-icon').innerText = isDarkTheme ? '☀️' : '🌙';
});

/**
 * Handle clear history button
 */
clearHistoryBtn.addEventListener('click', () => {
    if (calculator.history.length > 0) {
        if (confirm('Are you sure you want to clear all history?')) {
            calculator.clearHistory();
            updateHistory();
        }
    }
});

/**
 * Keyboard Support
 */
document.addEventListener('keydown', (e) => {
    // Numbers (0-9)
    if (e.key >= '0' && e.key <= '9') {
        calculator.appendNumber(e.key);
        updateDisplay();
    }
    
    // Decimal point
    if (e.key === '.') {
        e.preventDefault();
        calculator.appendNumber('.');
        updateDisplay();
    }
    
    // Operators
    if (e.key === '+') {
        e.preventDefault();
        calculator.chooseOperation('+');
        updateDisplay();
    }
    
    if (e.key === '-') {
        e.preventDefault();
        calculator.chooseOperation('-');
        updateDisplay();
    }
    
    if (e.key === '*') {
        e.preventDefault();
        calculator.chooseOperation('×');
        updateDisplay();
    }
    
    if (e.key === '/') {
        e.preventDefault();
        calculator.chooseOperation('÷');
        updateDisplay();
    }
    
    // Equals (Enter)
    if (e.key === 'Enter') {
        e.preventDefault();
        calculator.compute();
        updateHistory();
        updateDisplay();
    }
    
    // Delete (Backspace)
    if (e.key === 'Backspace') {
        e.preventDefault();
        calculator.delete();
        updateDisplay();
    }
    
    // Clear (Escape)
    if (e.key === 'Escape') {
        e.preventDefault();
        calculator.clear();
        updateDisplay();
    }
    
    // Percentage (%)
    if (e.key === '%') {
        e.preventDefault();
        calculator.calculatePercentage();
        updateDisplay();
    }
});

/**
 * Load saved theme on page load
 */
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.querySelector('.theme-icon').innerText = '☀️';
    } else {
        document.body.classList.remove('dark-theme');
        themeToggle.querySelector('.theme-icon').innerText = '🌙';
    }
}

/**
 * Initialize the application
 */
function init() {
    loadTheme();
    updateDisplay();
    updateHistory();
    
    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    console.log('Calculator initialized successfully!');
}

/**
 * Run initialization when DOM is fully loaded
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

/**
 * Add button press animation
 */
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mousedown', function() {
        this.style.transform = 'scale(0.95)';
    });
    
    button.addEventListener('mouseup', function() {
        this.style.transform = '';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});
