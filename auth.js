document.addEventListener("DOMContentLoaded", () => {
    const token = localStorage.getItem("token");

    // Sélecteurs
    const signInBtnDesktop = document.getElementById("signInBtn");
    const signInBtnMobile = document.getElementById("signInBtnMobile");
    const logoutBtn = document.getElementById("logoutBtn");

    if (token) {
        // Utilisateur connecté : cacher Sign In, afficher Logout
        if (signInBtnDesktop) signInBtnDesktop.style.display = "none";
        if (signInBtnMobile) signInBtnMobile.style.display = "none";
        if (logoutBtn) logoutBtn.style.display = "inline-block";

        // Ajouter événement click pour logout
        if (logoutBtn) {
            logoutBtn.addEventListener("click", (e) => {
                e.preventDefault();
                localStorage.removeItem("token");
                window.location.href = "index.html";
            });
        }
    } else {
        // Utilisateur non connecté : afficher Sign In, cacher Logout
        if (signInBtnDesktop) signInBtnDesktop.style.display = "inline-block";
        if (signInBtnMobile) signInBtnMobile.style.display = "inline-block";
        if (logoutBtn) logoutBtn.style.display = "none";
    }
});
