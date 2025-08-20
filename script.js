
var istatus = document.querySelector("h5");
var btnfriend = document.querySelector("#add")
var  check = 0;
// This script manages the status of a user as either "FRIEND" or "STRANGER"
// Adding event listeners to the buttons to change the status
// and color of the status text when clicked
btnfriend.addEventListener("click", function(){
    if (check === 0) {
          istatus.innerHTML = "FRIEND";
        istatus.style.color = "green";
        check = 1;
        btnfriend.innerHTML = "Remove Friend";
        btnfriend.style.backgroundColor = "red";
    }
  
    else {
        istatus.innerHTML = "STRANGER";
        istatus.style.color = "red";
        check = 0;
        btnfriend.innerHTML = "Add Friend";
        btnfriend.style.backgroundColor = "green";
    }
});

