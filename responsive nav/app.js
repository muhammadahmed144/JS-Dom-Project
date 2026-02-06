const sun = document.querySelector("#sun")
const moonNight = document.querySelector("#moon-night")
sun.addEventListener("click", () => {
    sun.style.display = "none"
    moonNight.style.display = "block"
    document.body.style.background = "#141414"
    document.body.style.link.color = "white"

})

moonNight.addEventListener("click", () => {
    sun.style.display = "block"
    moonNight.style.display = "none"
    document.body.style.background = "linear-gradient(skyblue,rgba(0, 0, 255, 0.674))"
})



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