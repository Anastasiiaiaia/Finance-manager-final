const categories = [
    "Food",
    "Transport",
    "Clothes",
    "Education",
    "Other"
];

class Expense {
    constructor(title, amount, category, date) {
        this.id = Date.now() + Math.random();
        this.title = title;
        this.amount = amount;
        this.category = category;
        this.date = date;
    }
}

const financeForm = document.getElementById("financeForm");
const title = document.getElementById("title");
const amount = document.getElementById("amount");
const category = document.getElementById("category");
const date = document.getElementById("date");
const expenseList = document.getElementById("expenseList");
const totalAmount = document.getElementById("totalAmount");
const filter = document.getElementById("filter");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];


function showCategories() {
    categories.forEach(function(item) {
        const option = document.createElement("option");
        option.value = item;
        option.textContent = item;
        category.appendChild(option);

        const filterOption = document.createElement("option");
        filterOption.value = item;
        filterOption.textContent = item;
        filter.appendChild(filterOption);
    });
}

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function calculateTotal() {
    const total = expenses.reduce(function(sum, item) {
        return sum + Number(item.amount);
    }, 0);

    totalAmount.textContent = total.toFixed(2) + " грн";
}

function showExpenses() {
    const selectedCategory = filter.value;

    const filtered = expenses.filter(function(item) {
        return selectedCategory === "All" || item.category === selectedCategory;
    });

    expenseList.textContent = "";

    if (filtered.length === 0) {
        expenseList.textContent = "You have no expenses yet";
        calculateTotal();
        return;
    }
    
    const formattedExpenses = filtered.map(function(item) {
        return {
            id: item.id,
            title: item.title,
            amount: Number(item.amount).toFixed(2),
            category: item.category,
            date: item.date
        };
    });

    formattedExpenses.forEach(function(item) {
           const { id, title, amount, category, date } = item;
           const div = document.createElement("div");
           div.className = "expense-item";
       
           div.innerHTML = `
           <div class="expense-info">
                <h3>${title}</h3>
                <p>Category: ${category}</p>
                <p>Date: ${date}</p>
            </div>
            <div>
                <p class="expense-amount">${amount} грн</p>
                <button class="deleteButton" data-id="${id}">Delete</button>
            </div>
            <hr class="line">
        `;
        expenseList.appendChild(div);
    });
    calculateTotal();
}

financeForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const expenseTitle = title.value.trim();
    const expenseAmount = Number(amount.value);
    const expenseCategory = category.value;
    const expenseDate = date.value;

    if (expenseTitle === "" || expenseAmount <= 0 || !Number.isFinite(expenseAmount) || expenseCategory === "" || expenseDate === "") {
        alert("Fill in all fields!");
        return;
    }

    const newExpense = new Expense(
        expenseTitle,
        expenseAmount,
        expenseCategory,
        expenseDate
    );

    expenses = [...expenses, newExpense];

    saveExpenses();
    showExpenses();
    financeForm.reset();
});

filter.addEventListener("change", function() {
    showExpenses();
});

expenseList.addEventListener("click", function(event) {
    if (event.target.classList.contains("deleteButton")) {
        const id = event.target.dataset.id;

        expenses = expenses.filter(function(item) {
            return String(item.id) !== id;
        });
        saveExpenses();
        showExpenses();
    }
});

showCategories();
showExpenses();