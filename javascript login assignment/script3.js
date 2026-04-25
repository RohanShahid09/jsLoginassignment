let name = prompt("Enter your name: ");
let pw = Number(prompt("Enter your password"));


if (name === "admin" && pw === 1234) {
    alert('Welcome Admin');
} 
else if (name === "teacher" && pw === 1111) {
    alert('Welcome Teacher');
} 
else if (name === "student" && pw === 2222) {
    alert('Welcome Student');
} 
else {
    alert('Invalid Credentials');
}

