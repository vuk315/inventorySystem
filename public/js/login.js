document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
  
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
  
      const username = document.getElementById("loginUsername").value.trim();
      const password = document.getElementById("loginPassword").value.trim();
  
      // Hardcoded korisnik za testiranje
      const validUser = {
        username: "admin",
        password: "123456"
      };
  
      if (username === validUser.username && password === validUser.password) {
        localStorage.setItem("loggedInUser", JSON.stringify({username}));
        window.location.href = "dashboard.html";
      } else {
        alert("Pogrešan username ili lozinka.");
      }
    });
  });
  