let humberger = document.querySelector("#humberger")
let closeHumberger = document.querySelector("#closeHumberger")
let responsive = document.querySelector(".responsive")

function humbergerHandler(){
    humberger.style.display = "none"
    responsive.style.display = "flex"
    closeHumberger.style.display = "block"
}
function closeHumbergerHandler(){
    closeHumberger.style.display = "none"
    responsive.style.display = "none"
    humberger.style.display = "block"
}

