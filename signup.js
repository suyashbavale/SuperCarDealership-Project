
function Submit() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    if (name === "" || email === "" || password === "") {
        alert("Enter the valid information.");
        return; 
    }
    alert(`Congratulations! Your account has been successfully created.Dive in and start exploring!`);
    document.getElementById('signupForm').reset();
}

