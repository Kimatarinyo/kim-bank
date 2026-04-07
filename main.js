// Initialize balance
let balance = 0;
let transactionHistory = [];

// DOM elements
const balanceElement = document.getElementById('balance');
const historyElement = document.getElementById('history');

// Update balance display
function updateBalance() {
    balanceElement.textContent = `$${balance.toFixed(2)}`;
}

// Add transaction to history
function addTransaction(type, amount) {
    const transaction = {
        type,
        amount,
        date: new Date().toLocaleString()
    };
    
    transactionHistory.unshift(transaction); // Add to beginning of array
    
    // Update history display
    renderHistory();
}

// Render transaction history
function renderHistory() {
    historyElement.innerHTML = '';
    
    transactionHistory.forEach(transaction => {
        const li = document.createElement('li');
        
        if (transaction.type === 'deposit') {
            li.innerHTML = `
                <span>Deposit: +$${transaction.amount.toFixed(2)}</span>
                <span class="deposit">$${transaction.amount.toFixed(2)}</span>
                <small>${transaction.date}</small>
            `;
            li.classList.add('deposit');
        } else {
            li.innerHTML = `
                <span>Withdrawal: -$${transaction.amount.toFixed(2)}</span>
                <span class="withdrawal">-$${transaction.amount.toFixed(2)}</span>
                <small>${transaction.date}</small>
            `;
            li.classList.add('withdrawal');
        }
        
        historyElement.appendChild(li);
    });
}

// Deposit function
function deposit() {
    const amountInput = document.getElementById('depositAmount');
    const amount = parseFloat(amountInput.value);
    
    if (isNaN(amount)) {
        alert('Please enter a valid amount');
        return;
    }
    
    if (amount <= 0) {
        alert('Deposit amount must be positive');
        return;
    }
    
    balance += amount;
    updateBalance();
    addTransaction('deposit', amount);
    
    // Clear input
    amountInput.value = '';
}

// Withdraw function
function withdraw() {
    const amountInput = document.getElementById('withdrawAmount');
    const amount = parseFloat(amountInput.value);
    
    if (isNaN(amount)) {
        alert('Please enter a valid amount');
        return;
    }
    
    if (amount <= 0) {
        alert('Withdrawal amount must be positive');
        return;
    }
    
    if (amount > balance) {
        alert('Insufficient funds');
        return;
    }
    
    balance -= amount;
    updateBalance();
    addTransaction('withdrawal', amount);
    
    // Clear input
    amountInput.value = '';
}

// Initialize the app
updateBalance();