document.addEventListener("DOMContentLoaded", (event) => {
    console.log("DOM has loaded successfuly");

    function addNumbers(number1, number2){
        return number1 + number2;
    }

    function subtractNumbers(number1, number2){
        return number1 - number2;
    }

    function multiplyNumbers(number1, number2){
        return number1 * number2;
    }

    function divideNumbers(number1, number2){
        return number1/number2;
    }

    /*
    const addButton = document.getElementById("addBtn");
    const subtractButton = document.getElementById("subtractBtn");
    const multiplyButton = document.getElementById("multiplyBtn");
    const divideButton = document.getElementById("divideBtn");

    addButton.addEventListener("click", addNumbers);
    subtractButton.addEventListener("click", subtractNumbers);
    multiplyButton.addEventListener("click", multiplyNumbers);
    divideButton.addEventListener("click", divideNumbers);
    */

    document.getElementById("addBtn").addEventListener("click", function() {

        const number1 = parseFloat(document.getElementById("number1").value) || 0;
        const number2 = parseFloat(document.getElementById("number2").value) || 0;
        const result = addNumbers(number1, number2);
        document.getElementById("calculation-result").textContent = result;
    });

    document.getElementById("subtractBtn").addEventListener("click", function () {
        const number1 = parseFloat(document.getElementById("number1").value) || 0;
        const number2 = parseFloat(document.getElementById("number2").value) || 0;
        const result = subtractNumbers(number1, number2);
        document.getElementById("calculation-result").textContent = result;
    });


    document.getElementById("multiplyBtn").addEventListener("click", function() {
        const number1 = parseFloat(document.getElementById("number1").value) || 0;
        const number2 = parseFloat(document.getElementById("number2").value) || 0;
        const result = multiplyNumbers(number1, number2);
        document.getElementById("calculation-result").textContent = result;
    });

    document.getElementById("divideBtn").addEventListener("click", function() {
        const number1 = parseFloat(document.getElementById("number1").value) || 0;
        const number2 = parseFloat(document.getElementById("number2").value) || 0;
        const result = divideNumbers(number1, number2);
        document.getElementById("calculation-result").textContent = result;
    });

})