function sumCalculator() {
    const n1 = document.getElementById('num1').value;
    const n2 = document.getElementById('num2').value;
<<<<<<< HEAD
    const n3 = document.getElementById('num2').value;

    const number1 = parseFloat(n1);
    const number2 = parseFloat(n2);
    const number3 = parseFloat(n3);

    const sum = number1 + number2 + number3;
=======

    const number1 = parseFloat(n1);
    const number2 = parseFloat(n2);

    const sum = number1 + number2;
>>>>>>> 6821a54e12022cf8d3b5769052ae01af36c174a9

    document.getElementById('res').textContent = sum;
}

function eraser() {
    document.getElementById('num1').value = "";
    document.getElementById('num2').value = "";
<<<<<<< HEAD
    document.getElementById('num2').value = "";
=======
>>>>>>> 6821a54e12022cf8d3b5769052ae01af36c174a9
    document.getElementById('res').textContent = "";
}
    