# Modern Calculator Web Application

A fully functional, responsive calculator web application built with HTML5, CSS3, and Vanilla JavaScript. Features a modern glassmorphism design, dark mode support, keyboard input, and calculation history tracking.

## 🎯 Features

### Core Calculator Functions
- **Basic Arithmetic**: Addition (+), Subtraction (-), Multiplication (×), Division (÷)
- **Advanced Operations**: Percentage calculations (%)
- **Decimal Support**: Full support for decimal numbers
- **Utility Functions**: Clear All (AC), Delete Last Character (DEL)
- **Error Handling**: Prevents division by zero and invalid inputs

### User Interface
- **Glassmorphism Design**: Modern, premium aesthetic with blur effects
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Dark Mode Toggle**: Switch between light and dark themes
- **Real-time Display**: Shows input and results instantly
- **Smooth Animations**: Hover effects and transitions for better UX

### Advanced Features
- **Keyboard Support**: Use keyboard for numbers, operators, and functions
  - Numbers: 0-9
  - Operators: +, -, *, /
  - Decimal: .
  - Equals: Enter
  - Delete: Backspace
  - Clear: Escape
  - Percentage: %

- **Calculation History**: Stores up to 50 recent calculations
  - Click any history item to reuse the result
  - Clear all history with one click
  - Persists across browser sessions (localStorage)

- **Theme Persistence**: Saves your theme preference

## 📁 Project Structure

```
calculator-app/
├── index.html          # Main HTML file with structure
├── styles.css          # Complete styling with glassmorphism
├── calculator.js       # Calculator logic and state management
├── app.js             # DOM manipulation and event handling
└── README.md          # Documentation
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No external dependencies required

### Installation

1. Clone or download the project:
```bash
git clone <repository-url>
cd calculator-app
```

2. Open `index.html` in your web browser:
```bash
# Using Python (if available)
python -m http.server 8000
# Then visit http://localhost:8000

# Or simply double-click index.html
```

## 💻 Usage

### Mouse Input
1. Click number buttons (0-9) to enter numbers
2. Click operator buttons (+, -, ×, ÷) to select operation
3. Click equals (=) to calculate result
4. Use AC to clear all, DEL to delete last digit
5. Use % for percentage calculations

### Keyboard Input
```
Numbers:     0-9
Operators:   + - * /
Decimal:     .
Equals:      Enter
Delete:      Backspace
Clear:       Escape
Percentage:  %
```

### Theme Toggle
Click the moon/sun icon in the top-right corner to switch between light and dark themes.

### History Panel
- View recent calculations in the right panel
- Click any calculation to reuse its result
- Click the trash icon to clear all history

## 🎨 Design Features

### Glassmorphism
- Frosted glass effect with backdrop blur
- Semi-transparent backgrounds
- Subtle borders and shadows
- Modern, premium appearance

### Color Scheme
**Light Theme:**
- Background: Light blue-gray (#f5f7fa)
- Text: Dark gray (#1a1a1a)
- Accents: Blue (#3b82f6) and Purple (#8b5cf6)

**Dark Theme:**
- Background: Dark slate (#0f172a)
- Text: Light gray (#f1f5f9)
- Accents: Blue (#3b82f6) and Purple (#8b5cf6)

### Responsive Breakpoints
- **Desktop**: Full layout with history panel
- **Tablet (≤768px)**: Stacked layout
- **Mobile (≤480px)**: Optimized single column

## 🔧 Technical Details

### JavaScript Concepts Used
- **DOM Manipulation**: Selecting and updating elements
- **Event Listeners**: Click and keyboard events
- **Functions**: Modular, reusable code
- **Classes**: Object-oriented Calculator class
- **Conditional Logic**: If-else for operations
- **Array Methods**: History management
- **Error Handling**: Try-catch and validation
- **LocalStorage**: Persisting data

### Calculator Logic
```javascript
// Calculator workflow:
1. User enters first number
2. User selects operator
3. User enters second number
4. User presses equals
5. Calculate result using switch statement
6. Display result
7. Add to history
```

### Key Methods

**Calculator Class:**
- `clear()`: Reset calculator state
- `delete()`: Remove last character
- `appendNumber(number)`: Add digit to current operand
- `chooseOperation(operation)`: Set operation
- `compute()`: Perform calculation
- `calculatePercentage()`: Calculate percentage
- `addToHistory(calculation)`: Save to history
- `getDisplayNumber(number)`: Format display

## 🎯 Performance Optimizations

- **Minimal Dependencies**: Pure vanilla JavaScript
- **Efficient DOM Updates**: Only update when necessary
- **LocalStorage Caching**: Fast history retrieval
- **CSS Grid Layout**: Efficient button arrangement
- **Smooth Animations**: GPU-accelerated transforms

## ♿ Accessibility

- **Keyboard Navigation**: Full keyboard support
- **Focus Indicators**: Visible focus states
- **ARIA Labels**: Descriptive button labels
- **Semantic HTML**: Proper heading hierarchy
- **Color Contrast**: WCAG AA compliant
- **Reduced Motion**: Respects prefers-reduced-motion

## 🐛 Error Handling

- **Division by Zero**: Alert user and prevent calculation
- **Invalid Input**: Gracefully handle edge cases
- **Floating Point Precision**: Round results to avoid errors
- **Multiple Decimals**: Prevent multiple decimal points
- **Leading Zeros**: Prevent invalid number formats

## 📱 Browser Support

- Chrome/Chromium: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Edge: ✅ Full support
- IE 11: ⚠️ Limited support (no CSS Grid)

## 🔐 Data Privacy

- All calculations are stored locally in browser
- No data sent to external servers
- History can be cleared anytime
- Theme preference saved locally

## 📝 Code Quality

- Clean, readable code with comments
- Modular structure (Calculator class + DOM handling)
- Consistent naming conventions
- DRY principle (Don't Repeat Yourself)
- Proper error handling
- Performance optimized

## 🚀 Future Enhancements

- Scientific calculator mode (sin, cos, tan, sqrt, etc.)
- Calculation export (CSV, PDF)
- Advanced themes (custom colors)
- Calculation templates for common operations
- Voice input support
- Multi-language support
- PWA (Progressive Web App) capabilities
- Unit conversion (currency, length, etc.)

## 📄 License

This project is open source and available for personal and commercial use.

## 👨‍💻 Author

Created as a modern calculator demonstration with professional design and functionality.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Improve code quality
- Enhance documentation

## 📞 Support

For issues or questions:
1. Check the documentation above
2. Review the code comments
3. Test with different browsers
4. Clear browser cache if needed

---

**Enjoy using the Modern Calculator!** ✨
