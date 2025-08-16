const input = document.querySelector("#calc-input")
const clearBtn = document.querySelector(".clear-btn");
const floatBtn = document.querySelector(".float-btn");
const numBtns = document.querySelectorAll(".num-btn");
const opBtns = document.querySelectorAll(".op-btn");

for (let i = 0; i < numBtns.length; i++) {
    numBtns[i].addEventListener("click", () => {
        input.value += numBtns[i].textContent;
    })
}

for (let i = 0; i < opBtns.length - 1; i++) {
    opBtns[i].addEventListener("click", () => {
        input.value += " " + opBtns[i].textContent + " ";
    })
}

floatBtn.addEventListener("click", () => {
    input.value += ".";
});

input.addEventListener("input", (e) => {
    clearBtn.textContent = "Del"
});

opBtns[opBtns.length - 1].addEventListener("click", () => { operate(input.value) })

clearBtn.addEventListener("click", () => {
    input.value = "";
});

const validateOp = (operation) => {
    return operation.split(' ');
};

const parseValue = (value) => {
    if (value.includes("."))
        parseFloat(value);
    else
        parseInt(value);
};

const operate = (expression) => {
    let values = validateOp(expression);
    let v1 = values[0];
    let operator = values[1];
    let v2 = values[2];
    switch (operator) {
        case '+':
            input.value = parseValue(v1) + parseValue(v2);
            break;
        case '-':
            input.value = parseValue(v1) - parseValue(v2);
            break;
        case '×':
            input.value = parseValue(v1) * parseValue(v2);
            break;
        case '+':
            input.value = parseValue(v1) / parseValue(v2);
            break;
        default:
            alert("expressao incorreta");
            break;
    }
};
