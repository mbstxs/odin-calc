const input = document.querySelector("#calc-input")
const clearBtn = document.querySelector(".clear-btn");
const floatBtn = document.querySelector(".float-btn");
const numBtns = document.querySelectorAll(".num-btn");
const opBtns = document.querySelectorAll(".op-btn");
const delCont = document.querySelector(".clear-btn").parentNode;
const delBtn = document.createElement("button");
delBtn.textContent = "del";
delBtn.style.width = "48.5%";
delBtn.style.fontSize = "20px";


delBtn.addEventListener("click", () => {
    if (input.value[input.value.length - 1] === ' ')
        input.value = input.value.substring(0, input.value.length - 3);
    else
        input.value = input.value.substring(0, input.value.length - 1);
    isInputEmpty()
});

input.focus()

input.addEventListener("keyup", (e) => {
    if (e.keyCode === 13)
        operate(input.value);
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
        floatBtn.disabled = false;
        isInputEmpty()
    })
}

floatBtn.addEventListener("click", () => {
    let lastInpt = input.value[input.value.length - 1]
    if (lastInpt == " " || lastInpt == "." || lastInpt == "")
        floatBtn.disabled = true;
    else {
        floatBtn.disabled = false;
        input.value += ".";
    }
});

const isInputEmpty = () => {
    if (input.value != "") {
        delCont.appendChild(delBtn);
    }
    if (input.value == "")
        delCont.removeChild(delBtn);

};

input.addEventListener("keyup", (e) => {
    isInputEmpty()
});

opBtns[opBtns.length - 1].addEventListener("click", () => { operate(input.value) })

clearBtn.addEventListener("click", () => {
    input.value = "";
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
            break;
        case '-':
            input.value = (parseValue(v1) - parseValue(v2)).toFixed(2);
            break;
        case '×':
            input.value = (parseValue(v1) * parseValue(v2)).toFixed(2);
            break;
        case '÷':
            if (parseValue(v2) == 0) {
                alert("can't divide by 0")
                input.value = input.value.substring(0, input.value.length - 1);
                break;
            }
            input.value = (parseValue(v1) / parseValue(v2)).toFixed(2);
            break;
        default:
            alert("incorrect expression");
            break;
    }
};
