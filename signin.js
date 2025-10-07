function SignIn() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const validEmail = "suyashbavale@gmail.com";
    const validPassword = "Suyash@123";
    if (email === validEmail && password === validPassword) {
        alert(" Welcome back! You have successfully signed in.");
    }  else {
        alert(" Invalid email or password. Please try again.");
    }  
    document.getElementById('signInForm').reset();
}