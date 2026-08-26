const display = document.getElementById('display');


function appendValue(input) {
  display.value += input;
}


function deleteLast() {
  // .slice(0, -1) keeps everything from index 0 up to (but not including) the last character
  display.value = display.value.slice(0, -1);
}


function clearDisplay() {
  display.value = '';
}

function calculateResult() {
  try {
    if (display.value.trim() !== '') {

      display.value = Function(`'use strict'; return (${display.value})`)();
    }
  } catch (error) {
    display.value = 'Error';
    setTimeout(clearDisplay, 1500); // Reset after showing error
  }
}