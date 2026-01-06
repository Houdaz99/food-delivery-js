document.addEventListener("DOMContentLoaded", () => {
    const token = localStorage.getItem("token");

    // Pages à protéger
    const protectedPages = ["menu.html", "services.html", "about.html", "contact.html"];
    const currentPage = window.location.pathname.split("/").pop();

    // Redirection si non connecté sur page protégée
    if (protectedPages.includes(currentPage) && !token) {
        window.location.href = "signin.html";
    }
});
