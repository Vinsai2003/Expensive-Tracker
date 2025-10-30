let table = document.getElementById("table");

function addRow() {
    let date = document.getElementsByClassName("dateInput")[0].value;
    let transactionType = document.getElementsByClassName("transactionType")[0].value;
    let amount = parseInt(document.getElementsByClassName("amountInput")[0].value);

    if (!date || isNaN(amount)) {
        alert("Please fill all fields correctly.");
        return;
    }

    let row = document.createElement("tr");

    let amountCell = document.createElement("td");
    amountCell.innerText = amount;

    let transactionCell = document.createElement("td");
    transactionCell.innerText = transactionType;

    let dateCell = document.createElement("td");
    dateCell.innerText = date;

    let binCell = document.createElement("td");
    let deleteButton = document.createElement("button");
    let binImage = document.createElement("img");
    binImage.src = "./delete.png";
    binImage.style.width = "30px";
    binImage.style.height = "30px";
    deleteButton.appendChild(binImage);
    deleteButton.classList.add("delete-button");
    deleteButton.onclick = () => deleteRow(row, amount, transactionType);
    binCell.appendChild(deleteButton);

    row.appendChild(amountCell);
    row.appendChild(transactionCell);
    row.appendChild(dateCell);
    row.appendChild(binCell);

    table.appendChild(row);

    
    let totalIncome = parseInt(document.getElementById("totalIncome").innerText);
    let totalExpenses = parseInt(document.getElementById("totalExpenses").innerText);
    let balance = parseInt(document.getElementById("balance").innerText);

    if (transactionType === "Income") {
        totalIncome += amount;
        balance += amount;
        document.getElementById("totalIncome").innerText = totalIncome;
    } else if (transactionType === "Expense") {
        totalExpenses += amount;
        balance -= amount;
        document.getElementById("totalExpenses").innerText = totalExpenses;
    }

    document.getElementById("balance").innerText = balance;
}

function deleteRow(row, amount, transactionType) {
    row.remove();

    let totalIncome = parseInt(document.getElementById("totalIncome").innerText);
    let totalExpenses = parseInt(document.getElementById("totalExpenses").innerText);
    let balance = parseInt(document.getElementById("balance").innerText);

    if (transactionType === "Income") {
        totalIncome -= amount;
        balance -= amount;
        document.getElementById("totalIncome").innerText = totalIncome;
    } else {
        totalExpenses -= amount;
        balance += amount;
        document.getElementById("totalExpenses").innerText = totalExpenses;
    }

    document.getElementById("balance").innerText = balance;
}

