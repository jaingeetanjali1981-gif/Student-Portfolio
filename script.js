 
// Dark and Light Mode
function changeTheme() {

    document.body.classList.toggle("dark-mode");

    let button = document.getElementById("themeBtn");

    if (document.body.classList.contains("dark-mode")) {
        button.innerHTML = "☀️ Light Mode";
    } else {
        button.innerHTML = "🌙 Dark Mode";
    }
}

// Read More Button
function showMore() {

    let info = document.getElementById("moreInfo");

    if (info.style.display === "none") {
        info.style.display = "block";
    } else {
        info.style.display = "none";
    }
}

// Contact Button
function contactMe() {
    window.location.href =
        "mailto:student@example.com";
}

// Back to Top
function goTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

