let display = document.getElementById('display');
let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetDisplay = false;
let scientificMode = false;
let isRadianMode = true;
let modeButton = document.getElementById('modeToggle');

function updateDisplay() {
    display.value = currentInput;
}

function appendNumber(num) {
    if (shouldResetDisplay) {
        currentInput = num;
        shouldResetDisplay = false;
    } else {
        if (currentInput === '0' && num !== '.') {
            currentInput = num;
        } else if (num === '.' && currentInput.includes('.')) {
            return;
        } else {
            currentInput += num;
        }
    }
    updateDisplay();
}

function appendOperator(op) {
    if (operator !== null && !shouldResetDisplay) {
        calculate();
    }
    previousInput = currentInput;
    operator = op;
    shouldResetDisplay = true;
}

function appendFunction(func) {
    try {
        let value = parseFloat(currentInput);
        let result;

        if (func === 'Math.sin') {
            result = isRadianMode ? Math.sin(value) : Math.sin(value * Math.PI / 180);
        } else if (func === 'Math.cos') {
            result = isRadianMode ? Math.cos(value) : Math.cos(value * Math.PI / 180);
        } else if (func === 'Math.tan') {
            result = isRadianMode ? Math.tan(value) : Math.tan(value * Math.PI / 180);
        } else if (func === 'Math.log10') {
            result = Math.log10(value);
        } else if (func === 'Math.log') {
            result = Math.log(value);
        } else if (func === 'Math.sqrt') {
            result = Math.sqrt(value);
        } else if (func === 'Math.exp') {
            result = Math.exp(value);
        }

        currentInput = result.toString();
        shouldResetDisplay = true;
        updateDisplay();
    } catch (e) {
        currentInput = 'Error';
        updateDisplay();
    }
}

function appendConstant(constant) {
    if (constant === 'pi') {
        currentInput = Math.PI.toString();
    } else if (constant === 'e') {
        currentInput = Math.E.toString();
    }
    shouldResetDisplay = true;
    updateDisplay();
}

function toggleSign() {
    let value = parseFloat(currentInput);
    currentInput = (-value).toString();
    updateDisplay();
}

function deleteLastChar() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function factorial() {
    try {
        let value = parseInt(currentInput);
        if (value < 0) {
            currentInput = 'Error';
        } else if (value === 0 || value === 1) {
            currentInput = '1';
        } else {
            let result = 1;
            for (let i = 2; i <= value; i++) {
                result *= i;
            }
            currentInput = result.toString();
        }
        shouldResetDisplay = true;
        updateDisplay();
    } catch (e) {
        currentInput = 'Error';
        updateDisplay();
    }
}

function toggleRadian() {
    isRadianMode = !isRadianMode;
    modeButton.textContent = isRadianMode ? 'Rad' : 'Deg';
}

function calculate() {
    if (operator === null || shouldResetDisplay) return;

    try {
        let prev = parseFloat(previousInput);
        let current = parseFloat(currentInput);
        let result;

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
                result = current === 0 ? 'Error' : prev / current;
                break;
            case '%':
                result = prev % current;
                break;
            case '**':
                result = Math.pow(prev, current);
                break;
            default:
                return;
        }

        currentInput = result.toString();
        operator = null;
        previousInput = '';
        shouldResetDisplay = true;
        updateDisplay();
    } catch (e) {
        currentInput = 'Error';
        updateDisplay();
    }
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function toggleScientific() {
    scientificMode = !scientificMode;
    let sciPanel = document.getElementById('scientificFunctions');
    if (scientificMode) {
        sciPanel.classList.add('visible');
        modeButton.textContent = 'Scientific';
    } else {
        sciPanel.classList.remove('visible');
        modeButton.textContent = 'Basic';
    }
}

document.getElementById('modeToggle').addEventListener('click', function () {
    if (this.textContent === 'Basic' || this.textContent === 'Scientific') {
        toggleScientific();
    }
});

window.addEventListener('load', function () {
    updateDisplay();
});