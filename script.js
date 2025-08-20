
var istatus = document.querySelector("h5");
var addfriend = document.querySelector("#add")
var removefriend = document.querySelector("#remove");
var  btn = 0;
// This script manages the status of a user as either "FRIEND" or "STRANGER"
// Adding event listeners to the buttons to change the status
// and color of the status text when clicked
addfriend.addEventListener("click", function(){
    if (btn === 0) {
          istatus.innerHTML = "FRIEND";
        istatus.style.color = "green";
        btn = 1;
    }
  
    else {
        istatus.innerHTML = "STRANGER";
        istatus.style.color = "red";
        btn = 0;
    }
});

