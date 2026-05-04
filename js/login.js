function switchTab(tab) {
    document.getElementById('content-student').classList.toggle('hidden', tab !== 'student');
    document.getElementById('content-admin').classList.toggle('hidden', tab !== 'admin');
}

// 🔐 LOGIN
document.addEventListener('DOMContentLoaded', () => {

    document.getElementById('student-form').addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('student-email').value;
        const password = document.getElementById('student-password').value;

        const user = window.quizStore.login(email, password);

        if (user && user.role === 'student') {
            window.location.href = 'dashboard.html';
        } else {
            alert("Invalid login");
        }
    });

    document.getElementById('admin-form').addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('admin-email').value;
        const password = document.getElementById('admin-password').value;

        const user = window.quizStore.login(email, password);

        if (user && user.role === 'admin') {
            window.location.href = 'admin.html';
        } else {
            alert("Invalid admin login");
        }
    });
});

// 🔥 SIGNUP
function handleSignup() {
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const role = document.getElementById('signup-role').value;

    const result = window.quizStore.signup(email, password, role);

    if (result.success) {
        alert("Signup successful! Now login.");
    } else {
        alert(result.message);
    }
}