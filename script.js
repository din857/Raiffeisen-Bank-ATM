let currentBalance = 1000;
const correctPin = "1234";

const pinInput = document.getElementById("pin");
const actionSelect = document.getElementById("action");
const amountInput = document.getElementById("amount");
const runButton = document.getElementById("run");
const messageDiv = document.getElementById("message");
const resetButton = document.getElementById("reset");

runButton.addEventListener("click", function () {
    const enteredPin = pinInput.value.trim();
    const action = actionSelect.value;
    const amount = parseFloat(amountInput.value);

    if (enteredPin !== correctPin) {
        messageDiv.innerText = "PIN-i është i gabuar!";
        messageDiv.style.color = "red";
        return;
    }

    if (!action) {
        messageDiv.innerText = "Ju lutem zgjidhni një veprim.";
        messageDiv.style.color = "red";
        return;
    }

    if (action === "balance") {
        messageDiv.innerText = `Balanca juaj është: ${currentBalance.toFixed(2)} EURO`;
        messageDiv.style.color = "green";
    }

    else if (action === "deposit") {
        if (isNaN(amount) || amount <= 0) {
            messageDiv.innerText = "Ju lutem shkruani një shumë valide.";
            messageDiv.style.color = "red";
            return;
        }

        currentBalance += amount;
        messageDiv.innerText = `Depozituat ${amount.toFixed(2)} EURO. Balanca e re: ${currentBalance.toFixed(2)} EURO`;
        messageDiv.style.color = "green";
        amountInput.value = "";
    }

    else if (action === "withdraw") {
        if (isNaN(amount) || amount <= 0) {
            messageDiv.innerText = "Ju lutem shkruani një shumë valide.";
            messageDiv.style.color = "red";
            return;
        }

        if (amount > currentBalance) {
            messageDiv.innerText = "Nuk keni mjaftueshëm para.";
            messageDiv.style.color = "red";
            return;
        }

        currentBalance -= amount;
        messageDiv.innerText = `Tërhoqët ${amount.toFixed(2)} EURO. Balanca e re: ${currentBalance.toFixed(2)} EURO`;
        messageDiv.style.color = "green";
        amountInput.value = "";
    }
});

resetButton.addEventListener("click", function () {
    pinInput.value = "";
    amountInput.value = "";
    actionSelect.value = "";
    messageDiv.innerText = "Mirë se vini! Vendosni PIN-in dhe zgjidhni veprimin.";
    messageDiv.style.color = "black";
});
