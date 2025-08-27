const input = document.querySelector("#calc-input")
const clearBtn = document.querySelector(".clear-btn");
const floatBtn = document.querySelector(".float-btn");
const numBtns = document.querySelectorAll(".num-btn");
const opBtns = document.querySelectorAll(".op-btn");

input.focus()

input.addEventListener("keyup", (e) => {
    if (e.keyCode === 13)
        operate(input.value)
})

for (let i = 0; i < numBtns.length; i++) {
    numBtns[i].addEventListener("click", () => {
        input.value += numBtns[i].textContent;
        isInputEmpty()
    })
}

for (let i = 0; i < opBtns.length - 1; i++) {
    opBtns[i].addEventListener("click", () => {
        input.value += " " + opBtns[i].textContent + " ";
        isInputEmpty()
    })
}

floatBtn.addEventListener("click", () => {
    // if last value in input is space, '.' or operator OR input is empty disable the
    input.value += ".";
    floatBtn.disabled = true
});

const isInputEmpty = () => {
    if (input.value != "") {
        clearBtn.textContent = "Del"
    }
};

input.addEventListener("keyup", () => {
    isInputEmpty()
});

opBtns[opBtns.length - 1].addEventListener("click", () => { operate(input.value) })

clearBtn.addEventListener("click", () => {
    if (clearBtn.textContent == 'C')
        input.value = "";
    else {
        if (input.value[input.value.length - 1] === ' ') {
            input.value = input.value.substring(0, input.value.length - 3)
        } else {
            input.value = input.value.substring(0, input.value.length - 1)
        }
    }
});

const validateOp = (operation) => {
    return operation.split(' ');
};

const parseValue = (value) => {
    if (value.includes(".")) {
        return parseFloat(value);
    }
    else
        return parseInt(value);
};

const operate = (expression) => {
    let values = validateOp(expression);
    let v1 = values[0];
    let operator = values[1];
    let v2 = values[2];
    switch (operator) {
        case '+':
            input.value = (parseValue(v1) + parseValue(v2)).toFixed(2);
            clearBtn.textContent = 'C'
            break;
        case '-':
            input.value = (parseValue(v1) - parseValue(v2)).toFixed(2);
            clearBtn.textContent = 'C'
            break;
        case '×':
            input.value = (parseValue(v1) * parseValue(v2)).toFixed(2);
            clearBtn.textContent = 'C'
            break;
        case '÷':
            if (parseValue(v2) == 0) {
                alert("can't divide by 0")
                input.value = input.value.substring(0, input.value.length - 1)
                break;
            }
            input.value = (parseValue(v1) / parseValue(v2)).toFixed(2);
            clearBtn.textContent = 'C'
            break;
        default:
            alert("incorrect expression");
            break;
    }
};
