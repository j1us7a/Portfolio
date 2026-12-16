function hamburger() {
    let menu = document.getElementById('menu');
    if (menu.style.display == "none") {
        menu.style.display = "initial"
    }
    else {
        menu.style.display = "none"
    }
}