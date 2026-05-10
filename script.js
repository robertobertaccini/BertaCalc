document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.btn');
    let currentInput = '';
    let operator = null;
    let previousInput = '';
    let shouldResetDisplay = false;

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.dataset.value;

            if (button.classList.contains('operator')) {
                handleOperator(value);
            } else if (button.classList.contains('clear')) {
                clearAll();
            } else if (button.classList.contains('equal')) {
                calculate();
            } else {
                appendNumber(value);
            }
        });
    });

    function appendNumber(number) {
        if (shouldResetDisplay) {
            currentInput = '';
            shouldResetDisplay = false;
        }
        if (number === '.' && currentInput.includes('.')) return;
        currentInput += number;
        updateDisplay();
    }

    function handleOperator(op) {
        if (currentInput === '') return;
        if (previousInput !== '') {
            calculate();
        }
        operator = op;
        previousInput = currentInput;
        currentInput = '';
        shouldResetDisplay = true;
    }

    function calculate() {
        if (previousInput === '' || currentInput === '' || operator === null) return;
        let result;
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);

        switch (operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    alert("Errore: Divisione per zero!");
                    clearAll();
                    return;
                }
                result = prev / current;
                break;
            default:
                return;
        }
        currentInput = result.toString();
        operator = null;
        previousInput = '';
        shouldResetDisplay = true;
        updateDisplay();
    }

    function clearAll() {
        currentInput = '';
        previousInput = '';
        operator = null;
        display.textContent = '0';
    }

    function updateDisplay() {
        display.textContent = currentInput || previousInput || '0';
    }
});