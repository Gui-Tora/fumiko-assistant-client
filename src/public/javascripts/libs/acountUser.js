function check() {
    if (sessionStorage.getItem(TOKENU)) {
        alert()
    }
}
document.addEventListener('load',()=>check())