const balance1 = document.getElementById("balance");
const income1 = document.getElementById("income");
const expense1 = document.getElementById("expense");

const descriptionInput = document.getElementById("descriptionInput");
const amountInput = document.getElementById("amountInput");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");

const addBtn = document.getElementById("addBtn");
const transactionList = document.getElementById("transactionList");
const error = document.getElementById("errorMessage");

let transactions = [];

function clearError() {
  error.textContent = "";
}

  descriptionInput.addEventListener("input", clearError);
  amountInput.addEventListener("input", clearError);
  typeInput.addEventListener("change", clearError);
  categoryInput.addEventListener("change", clearError);
  
function saveToLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// transactions = transactions.filter((t) => t.id !== 2);
//  delete id  = 2 , and return others expect id=2
function deleteTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id);
  updateUI();
}

function updateUI() {
  transactionList.innerHTML = "";

  let income = 0;
  let expense = 0;
  transactions.forEach((t) => {
    const li = document.createElement("li");

    li.innerHTML = `${t.description} - ${t.amount} 
    <button onclick="deleteTransaction(${t.id})" id="delBtn">❌</button>
    `;

    transactionList.appendChild(li);

    if (t.type === "Income") {
      income += t.amount;
    } else {
      expense += t.amount;
    }
  });
  const balance = income - expense;
  balance1.textContent = `$${balance.toFixed(2)}`;
  income1.textContent = `$${income.toFixed(2)}`;
  expense1.textContent = `$${expense.toFixed(2)}`;

  saveToLocalStorage();
}

addBtn.addEventListener("click", function () {
  const description = descriptionInput.value.trim();
  const amount = amountInput.value;
  const type = typeInput.value;
  const category = categoryInput.value;

  if (!description || !amount || !type || !category) {
    error.textContent = "Please enter all fields!!";
    return;
  }

  error.textContent = "";

  const transaction = {
    id: Date.now(),
    description,
    amount: Number(amount),
    type,
    category,
  };

  transactions.push(transaction);

  updateUI();

  function clearError() {
    error.textContent = "";
  }

  descriptionInput.value = "";
  amountInput.value = "";
  typeInput.value = "";
  categoryInput.value = "";
});

window.onload = function () {
  const saved = localStorage.getItem("transactions");

  if (saved) {
    transactions = JSON.parse(saved);
    updateUI();
  }
};
