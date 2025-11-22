
    document.getElementById("loginform").addEventListener("submit",function(e){
   e.preventDefault();
   var username = document.getElementById("username").value;
   var password = document.getElementById("password").value;
   var storedPassword = localStorage.getItem(username) 
   if(storedPassword === null ){
    alert("User Not Registerd")
   }
   else{
    if(storedPassword === password){
        alert("login Successfuly")
        window.location.href = 'index.html'
    }
    else{
        alert("Invailed Password")
        return
    }
   }
    })