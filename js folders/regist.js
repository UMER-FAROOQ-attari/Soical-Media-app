document.getElementById("registerform").addEventListener("submit", function(e) {
    e.preventDefault();

    
    var first_name = document.getElementById("first_name").value;
    var last_name = document.getElementById("last_name").value;
    var username = first_name + last_name; 
    var email = document.getElementById("email").value;
    var dob = document.getElementById("dob").value;
    var gender = document.getElementById("gander").value; 
    var password = document.getElementById("password").value;

    
    if(localStorage.getItem(username)){
        alert("user is alredy");
        return;
    }

  
    var userobj = {
        username: username,
        email: email,
        dob: dob,
        gender: gender,
        password: password
    }

    localStorage.setItem(username, JSON.stringify(userobj));
    localStorage.setItem("currentUser", username); 

    alert("User Register Successfully");
    window.location.href = 'login.html';
});
