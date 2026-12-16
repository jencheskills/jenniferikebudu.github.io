function calculate() {

    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;
    let operator = document.getElementById("operator").value;

    if (num1.trim() === "" || num2.trim() === "") {
        document.getElementById("result").innerText =
        "Please enter both numbers";
        return;
    }

    num1 = Number(num1);
    num2 = Number(num2);

    let result;

    if (operator === "+") {
        result = num1 + num2;
    }

    else if (operator === "-") {
        result = num1 - num2;
    }

    else if (operator === "*") {
        result = num1 * num2;
    }

    else if (operator === "/") {

        if (num2 === 0) {
            result = "Error: Cannot divide by zero";
        }

        else {
            result = num1 / num2;
        }
    }

    document.getElementById("result").innerText =
    "Result: " + result;

}

function resetCalculator() {

    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("operator").value = "+";

    document.getElementById("result").innerText =
    "Result: 0";

}

