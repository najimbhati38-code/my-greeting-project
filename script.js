function showMessage() {
    let name = document.getElementById("username").value;

    if (name === "") {
        document.getElementById("result").innerText = "Please enter your name";
    } else {
        let userName = name.toUpperCase();
        let message = "Hello " + userName + "! Welcome to my project.";

        document.getElementById("result").innerText = message;
    }
}