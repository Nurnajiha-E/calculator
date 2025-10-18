import { useState } from 'react';
import './Calculator.css';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [prev, setPrev] = useState(null);
  const [operation, setOperation] = useState(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num) => {
    if (newNumber) {
      setDisplay(String(num));
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleOperation = (op) => {
    const current = parseFloat(display);
    
    if (prev === null) {
      setPrev(current);
    } else if (operation) {
      const result = calculate(prev, current, operation);
      setDisplay(String(result));
      setPrev(result);
    }
    
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (prev, current, op) => {
    switch (op) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '*':
        return prev * current;
      case '/':
        return prev / current;
      default:
        return current;
    }
  };

  const handleEquals = () => {
    if (operation && prev !== null) {
      const result = calculate(prev, parseFloat(display), operation);
      setDisplay(String(result));
      setPrev(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPrev(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  return (
    <div className="calculator-wrapper">
      <div className="calculator-container">
        <div className="display">
          <div className="display-value">{display}</div>
        </div>
        
        <div className="buttons-grid">
          <button className="btn btn-clear" onClick={handleClear}>
            ลบ
          </button>
          <button className="btn btn-operator" onClick={() => handleOperation('/')}>
            ÷
          </button>
          <button className="btn btn-operator" onClick={() => handleOperation('*')}>
            ×
          </button>

          <button className="btn btn-number" onClick={() => handleNumber(7)}>7</button>
          <button className="btn btn-number" onClick={() => handleNumber(8)}>8</button>
          <button className="btn btn-number" onClick={() => handleNumber(9)}>9</button>
          <button className="btn btn-operator" onClick={() => handleOperation('-')}>−</button>

          <button className="btn btn-number" onClick={() => handleNumber(4)}>4</button>
          <button className="btn btn-number" onClick={() => handleNumber(5)}>5</button>
          <button className="btn btn-number" onClick={() => handleNumber(6)}>6</button>
          <button className="btn btn-operator" onClick={() => handleOperation('+')}>+</button>

          <button className="btn btn-number" onClick={() => handleNumber(1)}>1</button>
          <button className="btn btn-number" onClick={() => handleNumber(2)}>2</button>
          <button className="btn btn-number" onClick={() => handleNumber(3)}>3</button>
          <button className="btn btn-equals" onClick={handleEquals} style={{gridRow: 'span 2'}}>
            =
          </button>

          <button className="btn btn-number btn-zero" onClick={() => handleNumber(0)}>
            0
          </button>
          <button className="btn btn-decimal" onClick={handleDecimal}>.</button>
        </div>
      </div>
    </div>
  );
}