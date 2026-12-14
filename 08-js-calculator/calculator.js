// الآلة الحاسبة - المهمة 01

var result = document.getElementById("result");
var expression = document.getElementById("expression");
var buttons = document.querySelectorAll(".btn");

var current = "0";
var first = null;
var op = null;
var newNumber = false;

function show() {
    result.textContent = current;
    if (op != null) {
        expression.textContent = first + " " + op;
    } else {
        expression.textContent = "";
    }
}

function addNumber(n) {
    if (newNumber == true) {
        current = n;
        newNumber = false;
    } else if (current == "0") {
        current = n;
    } else {
        current = current + n;
    }
    show();
}

function addDot() {
    if (current.indexOf(".") == -1) {
        current = current + ".";
    }
    show();
}

function calc(a, b, o) {
    if (o == "+") return a + b;
    if (o == "-") return a - b;
    if (o == "*") return a * b;
    if (o == "/") return a / b;
}

function setOp(o) {
    // لو في عملية قبل نحسبها اول
    if (op != null && newNumber == false) {
        current = String(calc(Number(first), Number(current), op));
    }
    first = current;
    op = o;
    newNumber = true;
    show();
}

function equal() {
    if (op == null) return;

    if (op == "/" && current == "0") {
        current = "Error";
        first = null;
        op = null;
        newNumber = true;
        show();
        return;
    }

    var answer = calc(Number(first), Number(current), op);
    expression.textContent = first + " " + op + " " + current + " =";
    current = String(answer);
    result.textContent = current;
    first = null;
    op = null;
    newNumber = true;
}

function clearAll() {
    current = "0";
    first = null;
    op = null;
    newNumber = false;
    show();
}

function del() {
    if (current.length > 1) {
        current = current.slice(0, -1);
    } else {
        current = "0";
    }
    show();
}

function percent() {
    current = String(Number(current) / 100);
    show();
}

for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
        var num = this.dataset.num;
        var o = this.dataset.op;
        var action = this.dataset.action;

        if (num != undefined) {
            addNumber(num);
        } else if (o != undefined) {
            setOp(o);
        } else if (action == "clear") {
            clearAll();
        } else if (action == "delete") {
            del();
        } else if (action == "percent") {
            percent();
        } else if (action == "decimal") {
            addDot();
        } else if (action == "equals") {
            equal();
        }
    });
}

// الكيبورد
document.addEventListener("keydown", function (e) {
    var k = e.key;
    if (k >= "0" && k <= "9") addNumber(k);
    else if (k == "+" || k == "-" || k == "*" || k == "/") setOp(k);
    else if (k == "Enter" || k == "=") equal();
    else if (k == "Escape") clearAll();
    else if (k == "Backspace") del();
    else if (k == ".") addDot();
});
