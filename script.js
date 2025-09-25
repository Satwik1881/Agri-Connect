function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Function when clicking on a role card
function loginAs(role) {
  let username = prompt("Enter your " + role + " username:");
  let password = prompt("Enter your password:");
  
  if (username && password) {
    // store role in localStorage
    localStorage.setItem("userRole", role);
    localStorage.setItem("username", username);
    window.location.href = "dashboard.html";
  } else {
    alert("Login cancelled or invalid input.");
  }
}

// On dashboard load → display role & username
if (window.location.pathname.includes("dashboard.html")) {
  let role = localStorage.getItem("userRole") || "Guest";
  let user = localStorage.getItem("username") || "Unknown";
  document.getElementById("roleMessage").innerText = 
    "You are logged in as: " + role + " (" + user + ")";
}
