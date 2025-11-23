document.getElementById("loginform").addEventListener("submit", function (e) {
    e.preventDefault();
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
    var storedUser = localStorage.getItem(username)
  
    if (storedUser  === null) {
        alert("User Not Registerd")
        return;
    }

    var obj = JSON.parse(storedUser)
    if (obj.password === password) {
        // --------- NEW LINE ADDED BELOW ---------
        localStorage.setItem("currentUser", username); // Ye line zaroori hai!
        // ----------------------------------------
        alert("Login Successful")
        window.location.href = 'index.html'
    }
    else {
        alert("Invalid Password")
        return
    } 
})