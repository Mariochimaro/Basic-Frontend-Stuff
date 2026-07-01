let val = "";
let numbers = [];
let operations = [];

function display(n) {
    if (n === "+" || n === "-" || n === "*" || n === "/" || n === "^" || n === "√") {
        if (val !== "") {
            document.querySelector("input").value = n;
            numbers.push(parseFloat(val));
            operations.push(n);
            val = "";
        }
    } else {
        val += n;
        document.querySelector("input").value = val;
    }
}

function calculate() {
    if (val !== "") {
        numbers.push(parseFloat(val));
        val = "";
    }

    let result = numbers[0];    
    for (let i = 0; i <= operations.length; i++) {
        switch(operations[i]) {
            case "+":
                result += numbers[i+1];
                break;
            case "-":
                result -= numbers[i+1];
                break;
            case "*":
                result *= numbers[i+1];
                break;
            case "/":
                result /= numbers[i+1];
                break;
        }
    }
    document.querySelector("input").value = result;
    numbers = [];
    operations = [];
    val = result.toString();
}

function erase() {
    val = "";
    document.querySelector("input").value = val;
}

// Event listeners for number buttons
document.getElementById("1").addEventListener("click", function() { display("1"); });
document.getElementById("2").addEventListener("click", function() { display("2"); });
document.getElementById("3").addEventListener("click", function() { display("3"); });
document.getElementById("4").addEventListener("click", function() { display("4"); });
document.getElementById("5").addEventListener("click", function() { display("5"); });
document.getElementById("6").addEventListener("click", function() { display("6"); });
document.getElementById("7").addEventListener("click", function() { display("7"); });
document.getElementById("8").addEventListener("click", function() { display("8"); });
document.getElementById("9").addEventListener("click", function() { display("9"); });
document.getElementById("0").addEventListener("click", function() { display("0"); });
document.getElementById(".").addEventListener("click", function() { display("."); });

// Event listeners for operator buttons
document.getElementById("+").addEventListener("click", function() { display("+"); });
document.getElementById("-").addEventListener("click", function() { display("-"); });
document.getElementById("*").addEventListener("click", function() { display("*"); });
document.getElementById("/").addEventListener("click", function() { display("/"); });
document.getElementById("=").addEventListener("click", function() { calculate(); });
document.getElementById("c").addEventListener("click", function() {erase()});