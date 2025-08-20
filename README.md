# Friend Status Toggle

This is a simple JavaScript project that manages the status of a user as either **"FRIEND"** or **"STRANGER"**.  
It updates both the text and button styling dynamically when the button is clicked.

---

## Features
- Displays the current status (`FRIEND` or `STRANGER`) inside an `<h5>` element.
- Toggles status and styles when the "Add Friend" / "Remove Friend" button is clicked.
- Changes the color of the status text:
  - Green for **FRIEND**
  - Red for **STRANGER**
- Updates the button text and background color accordingly.

---

## Demo
- Initial state:  
  - Status: **STRANGER** (red)  
  - Button: **Add Friend** (green)

- After clicking the button:  
  - Status: **FRIEND** (green)  
  - Button: **Remove Friend** (red)

---

## Code Explanation
```javascript
var istatus = document.querySelector("h5");       // Selects the status text element
var btnfriend = document.querySelector("#add");   // Selects the button
var check = 0;                                    // Keeps track of current state (0 = Stranger, 1 = Friend)

btnfriend.addEventListener("click", function() {
    if (check === 0) {
        // Change to FRIEND
        istatus.innerHTML = "FRIEND";
        istatus.style.color = "green";
        check = 1;
        btnfriend.innerHTML = "Remove Friend";
        btnfriend.style.backgroundColor = "red";
    } else {
        // Change back to STRANGER
        istatus.innerHTML = "STRANGER";
        istatus.style.color = "red";
        check = 0;
        btnfriend.innerHTML = "Add Friend";
        btnfriend.style.backgroundColor = "green";
    }
});
