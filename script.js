let display = document.getElementById("display");

// Add numbers and operators
function appendValue(value) {
    if (display.value === "0" || display.value === "Error") {
        display.value = value;
    } else {
        display.value += value;
    }
}

// Clear the display
function clearDisplay() {
    display.value = "0";
}

// Delete the last character
function deleteNumber() {
    display.value = display.value.slice(0, -1);

    if (display.value === "") {
        display.value = "0";
    }
}

// Calculate the result
function calculate() {
    try {
        let expression = display.value;

        if (!/^[0-9+\-*/%. eE]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        let result = Function("return (" + expression + ")")();

        display.value = Number.isFinite(result)
            ? result
            : "Error";

    } catch (error) {
        display.value = "Error";
    }
}
