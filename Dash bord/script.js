// Food Application Login/Signup JavaScript

// DOM Elements
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const togglePasswordBtns = document.querySelectorAll('.toggle-password');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeForms();
    initializePasswordToggle();
    initializePasswordStrength();
    initializeSocialLogin();
    animateFloatingElements();
    addHoverEffects();
});

// Form Initialization
function initializeForms() {
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
}

// -------------------- LOGIN --------------------
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    const validUser = users.find(u => u.email === email && u.password === password);

    if (validUser) {
        localStorage.setItem("loggedInUser", JSON.stringify(validUser));
        showNotification("Login successful! Redirecting...", "success");
        setTimeout(() => {
            window.location.href = "FMDB.html";
        }, 1500);
    } else {
        showNotification("Invalid credentials!", "error");
    }
}

// -------------------- SIGNUP --------------------
function handleSignup(e) {
    e.preventDefault();
    
    const formData = new FormData(signupForm);
    const data = Object.fromEntries(formData);
    
    if (!data.firstName || !data.lastName || !data.email || !data.password || !data.confirmPassword) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    if (!isValidEmail(data.email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    if (data.password !== data.confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    if (data.password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }
    if (!data.terms) {
        showNotification('Please accept the terms and conditions', 'error');
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    const exists = users.find(u => u.email === data.email);

    if (exists) {
        showNotification("User already exists! Please login.", "error");
        window.location.href = "index.html";
        return;
    }

    users.push({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        password: data.password
    });

    localStorage.setItem("users", JSON.stringify(users));

    showNotification("Account created successfully! Redirecting to login...", "success");
    setTimeout(() => {
        window.location.href = "index.html";
    }, 2000);
}

// -------------------- PASSWORD TOGGLE --------------------
function initializePasswordToggle() {
    togglePasswordBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    });
}

// -------------------- PASSWORD STRENGTH --------------------
function initializePasswordStrength() {
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('input', checkPasswordStrength);
    }
}

function checkPasswordStrength() {
    const password = document.getElementById('password').value;
    const strengthFill = document.querySelector('.strength-fill');
    const strengthText = document.querySelector('.strength-text');
    
    if (!strengthFill || !strengthText) return;
    
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (password.length >= 12) strength += 25;
    if (/[a-z]/.test(password)) strength += 15;
    if (/[A-Z]/.test(password)) strength += 15;
    if (/[0-9]/.test(password)) strength += 15;
    if (/[^A-Za-z0-9]/.test(password)) strength += 15;
    
    strengthFill.style.width = `${strength}%`;
    
    if (strength < 30) {
        strengthFill.style.background = '#ff4757';
        strengthText.textContent = 'Weak';
    } else if (strength < 60) {
        strengthFill.style.background = '#ffa502';
        strengthText.textContent = 'Medium';
    } else {
        strengthFill.style.background = '#2ed573';
        strengthText.textContent = 'Strong';
    }
}

// -------------------- SOCIAL LOGIN --------------------
function initializeSocialLogin() {
    const socialBtns = document.querySelectorAll('.social-btn');
    socialBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const provider = this.classList.contains('google') ? 'Google' : 'Facebook';
            showNotification(`Logging in with ${provider}...`, 'info');
            
            setTimeout(() => {
                showNotification(`${provider} login successful!`, 'success');
            }, 1000);
        });
    });
}

// -------------------- UTILITIES --------------------
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 2rem;
        border-radius: 10px;
        color: #fff;
        font-weight: 500;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    switch(type) {
        case 'success': notification.style.background = '#2ed573'; break;
        case 'error': notification.style.background = '#ff4757'; break;
        case 'info': notification.style.background = '#3742fa'; break;
    }
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 300);
    }, 3000);
}

// -------------------- UI EFFECTS --------------------
function animateFloatingElements() {
    const elements = document.querySelectorAll('.food-item');
    elements.forEach((el, index) => {
        el.style.animationDelay = `${index * 2}s`;
    });
}

function addHoverEffects() {
    const buttons = document.querySelectorAll('.login-btn, .social-btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// -------------------- EXPORT (for testing) --------------------
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        handleLogin,
        handleSignup,
        checkPasswordStrength,
        isValidEmail,
        showNotification
    };
}
