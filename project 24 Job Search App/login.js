let selectedUserType = 'student';

function selectUserType(type) {
    selectedUserType = type;
    
    // Update button states
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    event.target.closest('.type-btn').classList.add('active');
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Demo credentials check
    const validCredentials = {
        'student@demo.com': { password: 'demo123', type: 'student' },
        'recruiter@demo.com': { password: 'demo123', type: 'recruiter' }
    };
    
    if (validCredentials[email] && validCredentials[email].password === password) {
        // Store user info
        localStorage.setItem('userType', validCredentials[email].type);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('isLoggedIn', 'true');
        
        // Redirect based on user type
        if (validCredentials[email].type === 'student') {
            window.location.href = 'student-dashboard.html';
        } else {
            window.location.href = 'recruiter-dashboard.html';
        }
    } else {
        alert('Invalid credentials! Use demo credentials or create an account.');
    }
}

function socialLogin(provider) {
    alert(`${provider} login would be implemented here. For demo, use the demo credentials.`);
}

function showForgotPassword() {
    alert('Forgot password functionality would be implemented here.');
}

function showSignup() {
    alert('Signup functionality would be implemented here.');
}

function showDemoModal() {
    document.getElementById('demoModal').style.display = 'block';
}

function closeDemoModal() {
    document.getElementById('demoModal').style.display = 'none';
}

function fillDemoCredentials(email, password) {
    document.getElementById('email').value = email;
    document.getElementById('password').value = password;
    
    // Set correct user type
    if (email.includes('student')) {
        selectUserType('student');
        document.querySelector('.type-btn').classList.add('active');
        document.querySelectorAll('.type-btn')[1].classList.remove('active');
    } else {
        selectUserType('recruiter');
        document.querySelectorAll('.type-btn')[0].classList.remove('active');
        document.querySelectorAll('.type-btn')[1].classList.add('active');
    }
    
    closeDemoModal();
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('demoModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}