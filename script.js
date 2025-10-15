// Grocery Store Data
let store = {};

// Update header statistics with animation
function updateStats() {
    const itemCount = Object.keys(store).length;
    let totalValue = 0;
    
    for (const [name, details] of Object.entries(store)) {
        totalValue += details.price * details.quantity;
    }
    
    // Animate counter
    animateValue('total-items', parseInt(document.getElementById('total-items').textContent) || 0, itemCount, 500);
    animateValue('total-value', parseFloat(document.getElementById('total-value').textContent) || 0, totalValue, 500);
}

// Animate number counting
function animateValue(id, start, end, duration) {
    const element = document.getElementById(id);
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = id === 'total-value' ? current.toFixed(2) : Math.floor(current);
    }, 16);
}

// Show/Hide Sections with smooth transitions
function showSection(sectionName) {
    // Hide all sections with fade out
    const sections = ['menu-section', 'add-section', 'view-section', 'update-section', 'bill-section'];
    sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
            element.style.opacity = '0';
            setTimeout(() => {
                element.classList.add('hidden');
            }, 300);
        }
    });

    // Show selected section with fade in
    setTimeout(() => {
        if (sectionName === 'menu') {
            const menuSection = document.querySelector('.menu-section');
            menuSection.classList.remove('hidden');
            setTimeout(() => {
                menuSection.style.opacity = '1';
            }, 10);
        } else if (sectionName === 'add') {
            const addSection = document.getElementById('add-section');
            addSection.classList.remove('hidden');
            setTimeout(() => {
                addSection.style.opacity = '1';
            }, 10);
        } else if (sectionName === 'view') {
            const viewSection = document.getElementById('view-section');
            viewSection.classList.remove('hidden');
            viewItems();
            setTimeout(() => {
                viewSection.style.opacity = '1';
            }, 10);
        } else if (sectionName === 'update') {
            const updateSection = document.getElementById('update-section');
            updateSection.classList.remove('hidden');
            setTimeout(() => {
                updateSection.style.opacity = '1';
            }, 10);
        } else if (sectionName === 'bill') {
            const billSection = document.getElementById('bill-section');
            billSection.classList.remove('hidden');
            generateBill();
            setTimeout(() => {
                billSection.style.opacity = '1';
            }, 10);
        }
    }, 300);

    // Clear messages
    clearMessages();
}

// Clear all messages
function clearMessages() {
    const messages = document.querySelectorAll('.message');
    messages.forEach(msg => {
        msg.className = 'message';
        msg.textContent = '';
    });
}

// Show message
function showMessage(elementId, text, type) {
    const messageElement = document.getElementById(elementId);
    messageElement.textContent = text;
    messageElement.className = `message ${type}`;
}

// Capitalize first letter
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

// Add Item Function with success animation
document.getElementById('add-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = capitalize(document.getElementById('add-name').value.trim());
    const price = parseFloat(document.getElementById('add-price').value);
    const quantity = parseInt(document.getElementById('add-quantity').value);

    if (name && price >= 0 && quantity > 0) {
        store[name] = {
            price: price,
            quantity: quantity
        };
        
        updateStats();
        showMessage('add-message', `✅ ${name} added successfully!`, 'success');
        
        // Add celebration effect
        createConfetti();
        
        // Clear form
        document.getElementById('add-form').reset();
        
        // Auto-hide message after 3 seconds
        setTimeout(() => {
            clearMessages();
        }, 3000);
    } else {
        showMessage('add-message', '❌ Please fill all fields correctly!', 'error');
    }
});

// Create confetti effect
function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#10b981', '#f59e0b', '#ef4444', '#3b82f6'];
    const confettiCount = 30;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.position = 'fixed';
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = confetti.style.width;
        confetti.style.borderRadius = '50%';
        confetti.style.zIndex = '9999';
        confetti.style.animation = `confetti-fall ${Math.random() * 2 + 2}s linear forwards`;
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 4000);
    }
}

// View Items Function with visual enhancements
function viewItems() {
    const container = document.getElementById('items-table-container');
    
    if (Object.keys(store).length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="icon"><i class="fas fa-shopping-basket"></i></div>
                <h3>No items available</h3>
                <p>Add some items to get started!</p>
            </div>
        `;
        return;
    }

    // Calculate max quantity for progress bar
    let maxQuantity = 0;
    for (const [name, details] of Object.entries(store)) {
        if (details.quantity > maxQuantity) maxQuantity = details.quantity;
    }

    let tableHTML = `
        <div class="inventory-stats">
            <div class="stat-card">
                <i class="fas fa-box-open"></i>
                <div>
                    <h3>${Object.keys(store).length}</h3>
                    <p>Total Items</p>
                </div>
            </div>
            <div class="stat-card">
                <i class="fas fa-layer-group"></i>
                <div>
                    <h3>${Object.values(store).reduce((sum, item) => sum + item.quantity, 0)}</h3>
                    <p>Total Stock</p>
                </div>
            </div>
            <div class="stat-card">
                <i class="fas fa-coins"></i>
                <div>
                    <h3>₹${Object.entries(store).reduce((sum, [name, details]) => sum + (details.price * details.quantity), 0).toFixed(2)}</h3>
                    <p>Total Worth</p>
                </div>
            </div>
        </div>
        <table class="items-table">
            <thead>
                <tr>
                    <th><i class="fas fa-shopping-bag"></i> Item</th>
                    <th><i class="fas fa-tag"></i> Price (₹)</th>
                    <th><i class="fas fa-boxes"></i> Quantity</th>
                    <th><i class="fas fa-chart-line"></i> Stock Level</th>
                    <th><i class="fas fa-calculator"></i> Total (₹)</th>
                </tr>
            </thead>
            <tbody>
    `;

    for (const [name, details] of Object.entries(store)) {
        const itemTotal = (details.price * details.quantity).toFixed(2);
        const stockPercentage = (details.quantity / maxQuantity) * 100;
        const stockColor = stockPercentage > 60 ? '#10b981' : stockPercentage > 30 ? '#f59e0b' : '#ef4444';
        
        tableHTML += `
            <tr class="item-row">
                <td><strong><i class="fas fa-circle" style="color: ${stockColor}; font-size: 0.6em; margin-right: 8px;"></i>${name}</strong></td>
                <td><span class="price-badge">₹${details.price.toFixed(2)}</span></td>
                <td><span class="quantity-badge">${details.quantity}</span></td>
                <td>
                    <div class="progress-bar-container">
                        <div class="progress-bar" style="width: ${stockPercentage}%; background: ${stockColor};"></div>
                    </div>
                    <small style="color: ${stockColor}; font-weight: 600;">${stockPercentage.toFixed(0)}%</small>
                </td>
                <td><strong class="total-price">₹${itemTotal}</strong></td>
            </tr>
        `;
    }

    tableHTML += `
            </tbody>
        </table>
    `;

    container.innerHTML = tableHTML;
    
    // Animate rows
    setTimeout(() => {
        document.querySelectorAll('.item-row').forEach((row, index) => {
            row.style.animation = `fadeIn 0.5s ease forwards ${index * 0.1}s`;
            row.style.opacity = '0';
        });
    }, 10);
}

// Update Item Function with animation
document.getElementById('update-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = capitalize(document.getElementById('update-name').value.trim());
    const price = parseFloat(document.getElementById('update-price').value);
    const quantity = parseInt(document.getElementById('update-quantity').value);

    if (store.hasOwnProperty(name)) {
        store[name] = {
            price: price,
            quantity: quantity
        };
        
        updateStats();
        showMessage('update-message', `✅ ${name} updated successfully!`, 'success');
        
        // Add mini celebration
        createMiniConfetti();
        
        // Clear form
        document.getElementById('update-form').reset();
        
        // Auto-hide message after 3 seconds
        setTimeout(() => {
            clearMessages();
        }, 3000);
    } else {
        showMessage('update-message', `❌ Item "${name}" not found!`, 'error');
    }
});

// Create mini confetti effect
function createMiniConfetti() {
    const colors = ['#667eea', '#764ba2', '#10b981'];
    const confettiCount = 15;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = '50%';
        confetti.style.top = '30%';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.position = 'fixed';
        confetti.style.width = '8px';
        confetti.style.height = '8px';
        confetti.style.borderRadius = '50%';
        confetti.style.zIndex = '9999';
        confetti.style.transform = `translate(-50%, -50%) rotate(${Math.random() * 360}deg)`;
        confetti.style.animation = `confetti-fall ${Math.random() * 1.5 + 1}s ease-out forwards`;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 2500);
    }
}

// Generate Bill Function with enhanced visuals
function generateBill() {
    const container = document.getElementById('bill-container');
    
    if (Object.keys(store).length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="icon"><i class="fas fa-receipt"></i></div>
                <h3>No items to bill</h3>
                <p>Add some items first!</p>
            </div>
        `;
        return;
    }

    let total = 0;
    let itemCount = 0;
    const billNumber = Math.floor(Math.random() * 900000) + 100000;
    
    let billHTML = `
        <div class="bill-card">
            <div class="bill-header">
                <div class="bill-logo">
                    <i class="fas fa-store"></i>
                </div>
                <h3>🧾 GROCERY BILL</h3>
                <p class="bill-number">Bill #${billNumber}</p>
                <p>${new Date().toLocaleDateString('en-IN', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    weekday: 'long'
                })}</p>
                <p style="margin-top: 5px; font-size: 0.9em;">${new Date().toLocaleTimeString('en-IN')}</p>
            </div>
            <div class="bill-divider"></div>
            <div class="bill-items">
    `;

    for (const [name, details] of Object.entries(store)) {
        const itemTotal = details.price * details.quantity;
        total += itemTotal;
        itemCount += details.quantity;
        
        billHTML += `
            <div class="bill-item">
                <div class="bill-item-details">
                    <strong><i class="fas fa-shopping-bag"></i> ${name}</strong><br>
                    <small class="bill-calculation">
                        <i class="fas fa-tag"></i> ₹${details.price.toFixed(2)} × 
                        <i class="fas fa-boxes"></i> ${details.quantity} units
                    </small>
                </div>
                <div class="bill-item-price">
                    <strong>₹${itemTotal.toFixed(2)}</strong>
                </div>
            </div>
        `;
    }

    const tax = total * 0.05; // 5% tax
    const discount = total > 500 ? total * 0.1 : 0; // 10% discount on bills over 500
    const finalTotal = total + tax - discount;

    billHTML += `
            </div>
            <div class="bill-divider"></div>
            <div class="bill-summary">
                <div class="summary-row">
                    <span><i class="fas fa-shopping-cart"></i> Subtotal (${itemCount} items):</span>
                    <span>₹${total.toFixed(2)}</span>
                </div>
                <div class="summary-row">
                    <span><i class="fas fa-percentage"></i> Tax (5%):</span>
                    <span class="tax-amount">+ ₹${tax.toFixed(2)}</span>
                </div>
    `;
    
    if (discount > 0) {
        billHTML += `
                <div class="summary-row discount-row">
                    <span><i class="fas fa-gift"></i> Discount (10%):</span>
                    <span class="discount-amount">- ₹${discount.toFixed(2)}</span>
                </div>
        `;
    }
    
    billHTML += `
            </div>
            <div class="bill-total">
                <i class="fas fa-wallet"></i> Grand Total: ₹${finalTotal.toFixed(2)}
            </div>
            <div class="bill-footer">
                <p><i class="fas fa-heart"></i> Thank you for shopping with us!</p>
                <p class="savings-note">${discount > 0 ? `You saved ₹${discount.toFixed(2)} on this purchase!` : 'Shop above ₹500 to get 10% discount!'}</p>
            </div>
        </div>
    `;

    container.innerHTML = billHTML;
    
    // Animate bill items
    setTimeout(() => {
        document.querySelectorAll('.bill-item').forEach((item, index) => {
            item.style.animation = `slideInFromRight 0.5s ease forwards ${index * 0.1}s`;
            item.style.opacity = '0';
        });
    }, 10);
}

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    if (!isLoggedIn || isLoggedIn !== 'true') {
        // Not logged in, redirect to login page
        window.location.href = 'login.html';
        return;
    }
    
    // Show menu section by default
    showSection('menu');
    
    // Initialize stats
    updateStats();
    
    // Add some sample data for demonstration (optional - can be removed)
    store = {
        'Rice': { price: 50.00, quantity: 10 },
        'Milk': { price: 60.00, quantity: 5 },
        'Sugar': { price: 45.00, quantity: 3 },
        'Bread': { price: 35.00, quantity: 8 },
        'Eggs': { price: 80.00, quantity: 6 }
    };
    updateStats();
    
    // Add welcome animation
    setTimeout(() => {
        const menuButtons = document.querySelectorAll('.menu-btn');
        menuButtons.forEach((btn, index) => {
            btn.style.animation = `fadeIn 0.6s ease forwards ${index * 0.1}s`;
            btn.style.opacity = '0';
        });
    }, 100);
});

// Logout function
function logout() {
    // Clear session
    sessionStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('loginTime');
    
    // Show confirmation message
    if (confirm('Are you sure you want to logout?')) {
        // Redirect to login page
        window.location.href = 'login.html';
    }
}
