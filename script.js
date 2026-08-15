let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function formatCurrency(amount) {
  return '₹' + amount.toFixed(2);
}

function saveTransactions() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

function updateSummary() {
  let totalIncome = 0,
      totalExpense = 0;
  transactions.forEach(tx => {
    if (tx.type === 'income') {
      totalIncome += tx.amount;
    } else {
      totalExpense += tx.amount;
    }
  });
  document.getElementById('total-income').textContent = formatCurrency(totalIncome);
  document.getElementById('total-expense').textContent = formatCurrency(totalExpense);
  document.getElementById('net-balance').textContent = formatCurrency(totalIncome - totalExpense);
}


function renderTransactions() {
  const tbody = document.getElementById('transaction-list');
  tbody.innerHTML = ''; 
  transactions.forEach((tx, index) => {
    const tr = document.createElement('tr');

    
    const tdDate = document.createElement('td');
    
    tdDate.textContent = new Date(tx.date).toLocaleDateString();
    tr.appendChild(tdDate);


    const tdDesc = document.createElement('td');
    tdDesc.textContent = tx.description;
    tr.appendChild(tdDesc);

    const tdType = document.createElement('td');
    tdType.textContent = tx.type.charAt(0).toUpperCase() + tx.type.slice(1);
    tr.appendChild(tdType);


    const tdAmount = document.createElement('td');
    tdAmount.textContent = formatCurrency(tx.amount);
    tr.appendChild(tdAmount);

    const tdAction = document.createElement('td');
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', () => {
      transactions.splice(index, 1);
      saveTransactions();
      renderTransactions();
      updateSummary();
    });
    tdAction.appendChild(deleteBtn);
    tr.appendChild(tdAction);

    tbody.appendChild(tr);
  });
}


document.getElementById('transaction-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const description = document.getElementById('description').value.trim();
  const amountValue = parseFloat(document.getElementById('amount').value);
  const type = document.getElementById('type').value;

  if (!description || isNaN(amountValue)) {
    alert('Please enter valid details.');
    return;
  }

  const transaction = {
    description: description,
    amount: amountValue,
    type: type,
    date: new Date() 
  };

  transactions.push(transaction);
  saveTransactions();
  renderTransactions();
  updateSummary();

  this.reset();
});

renderTransactions();
updateSummary();
