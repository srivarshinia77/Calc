const display = document.getElementById('display');

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  const expression = display.value;
  if (expression === '') return;

  if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
    display.value = 'Error';
    return;
  }

  try {
    const result = eval(expression);
    if (!isFinite(result)) {
      display.value = 'Cannot divide by 0';
    } else {
      display.value = String(parseFloat(result.toFixed(10)));
    }
  } catch (e) {
    display.value = 'Error';
  }
}