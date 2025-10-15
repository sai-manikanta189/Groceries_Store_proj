// Create Particle System
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random positioning
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random size
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random animation delay and duration
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// Initialize particles on load
window.addEventListener('DOMContentLoaded', createParticles);

// Password Toggle Functionality
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

togglePassword.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    
    // Toggle icon
    const icon = this.querySelector('i');
    icon.classList.toggle('fa-eye');
    icon.classList.toggle('fa-eye-slash');
});

// Form Validation & Submission
const loginForm = document.getElementById('loginForm');
const successOverlay = document.getElementById('successOverlay');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Simple validation (replace with actual authentication)
    if (username && password) {
        // Show success animation
        successOverlay.classList.add('active');
        
        // Create celebration confetti
        createLoginConfetti();
        
        // Store credentials if remember me is checked
        if (rememberMe) {
            localStorage.setItem('rememberMe', 'true');
            localStorage.setItem('username', username);
        }
        
        // Store login session
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('loginTime', new Date().toISOString());
        
        // Redirect to main app after 2.5 seconds
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2500);
    }
});

// Create Login Success Confetti
function createLoginConfetti() {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#10b981', '#f59e0b'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'login-confetti';
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = confetti.style.width;
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.zIndex = '10000';
        confetti.style.pointerEvents = 'none';
        
        // Animation
        const animation = confetti.animate([
            { 
                transform: 'translateY(0) rotate(0deg)',
                opacity: 1
            },
            { 
                transform: `translateY(100vh) rotate(${Math.random() * 720}deg)`,
                opacity: 0
            }
        ], {
            duration: Math.random() * 2000 + 2000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        document.body.appendChild(confetti);
        
        animation.onfinish = () => confetti.remove();
    }
}

// Input Focus Animation
const inputs = document.querySelectorAll('.input-wrapper input');

inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});

// Social Login Handlers
const googleBtn = document.querySelector('.google-btn');
const appleBtn = document.querySelector('.apple-btn');

googleBtn.addEventListener('click', function() {
    alert('Google login integration coming soon!');
    createButtonRipple(this);
});

appleBtn.addEventListener('click', function() {
    alert('Apple login integration coming soon!');
    createButtonRipple(this);
});

// Button Ripple Effect
function createButtonRipple(button) {
    const ripple = document.createElement('div');
    ripple.style.position = 'absolute';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(102, 126, 234, 0.5)';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.pointerEvents = 'none';
    
    const rect = button.getBoundingClientRect();
    ripple.style.left = '50%';
    ripple.style.top = '50%';
    
    button.appendChild(ripple);
    
    ripple.animate([
        { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
        { transform: 'translate(-50%, -50%) scale(4)', opacity: 0 }
    ], {
        duration: 600,
        easing: 'ease-out'
    }).onfinish = () => ripple.remove();
}

// Sign Up Link Handler
const signupLink = document.getElementById('signupLink');
signupLink.addEventListener('click', function(e) {
    e.preventDefault();
    alert('Sign up page coming soon!');
});

// Forgot Password Handler
const forgotPassword = document.querySelector('.forgot-password');
forgotPassword.addEventListener('click', function(e) {
    e.preventDefault();
    alert('Password recovery coming soon!');
});



// Initialize login page
window.addEventListener('DOMContentLoaded', function() {
    // Check if already logged in
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
        // Already logged in, redirect to main page
        window.location.href = 'index.html';
        return;
    }
    
    // Check for Remember Me
    const rememberMe = localStorage.getItem('rememberMe');
    const savedUsername = localStorage.getItem('username');
    
    if (rememberMe === 'true' && savedUsername) {
        document.getElementById('username').value = savedUsername;
        document.getElementById('rememberMe').checked = true;
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Alt + L to focus on username
    if (e.altKey && e.key === 'l') {
        e.preventDefault();
        document.getElementById('username').focus();
    }
    
    // Alt + P to focus on password
    if (e.altKey && e.key === 'p') {
        e.preventDefault();
        document.getElementById('password').focus();
    }
});

// Add shake animation on invalid login
function shakeLoginCard() {
    const loginCard = document.querySelector('.login-card');
    loginCard.style.animation = 'shake 0.5s';
    setTimeout(() => {
        loginCard.style.animation = '';
    }, 500);
}

// Add shake keyframe animation
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
        20%, 40%, 60%, 80% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Mouse move parallax effect
document.addEventListener('mousemove', function(e) {
    const shapes = document.querySelectorAll('.shape');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.5;
        const x = (mouseX - 0.5) * speed * 50;
        const y = (mouseY - 0.5) * speed * 50;
        
        shape.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// Add typing effect to welcome text
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Animate welcome text on page load
window.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const welcomeText = document.querySelector('.form-header h2');
        if (welcomeText) {
            const originalText = welcomeText.textContent;
            typeWriter(welcomeText, originalText, 80);
        }
    }, 500);
});

// Add floating animation to logo
const logoCircle = document.querySelector('.logo-circle');
let logoAnimation;

function animateLogo() {
    let scale = 1;
    let growing = true;
    
    logoAnimation = setInterval(() => {
        if (growing) {
            scale += 0.001;
            if (scale >= 1.05) growing = false;
        } else {
            scale -= 0.001;
            if (scale <= 1) growing = true;
        }
        logoCircle.style.transform = `scale(${scale})`;
    }, 16);
}

// Form validation feedback
inputs.forEach(input => {
    input.addEventListener('input', function() {
        if (this.value.length > 0) {
            if (this.validity.valid) {
                this.style.borderColor = '#10b981';
                this.parentElement.querySelector('.input-icon').style.color = '#10b981';
            } else {
                this.style.borderColor = '#ef4444';
                this.parentElement.querySelector('.input-icon').style.color = '#ef4444';
            }
        } else {
            this.style.borderColor = '#e0e0e0';
            this.parentElement.querySelector('.input-icon').style.color = '#667eea';
        }
    });
});

// Console welcome message
console.log('%c🛒 Grocery Store Login', 'font-size: 20px; font-weight: bold; color: #667eea;');
console.log('%cWelcome to the admin panel!', 'font-size: 14px; color: #764ba2;');
console.log('%cDefault credentials: admin / admin123', 'font-size: 12px; color: #666;');
