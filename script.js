
var istatus = document.querySelector("h5");
var addfriend = document.querySelector("#add")
var removefriend = document.querySelector("#remove");

// Adding event listeners to the buttons to change the status
// and color of the status text when clicked
addfriend.addEventListener("click", function(){
    istatus.innerHTML = "FRIEND";
    istatus.style.color = "green";
});

removefriend.addEventListener("click", function(){
    istatus.innerHTML = "STRANGER";
    istatus.style.color = "red";
});