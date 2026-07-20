let sliderImg = [...document.querySelectorAll("img")]
let buttons = [...document.querySelectorAll("a")]

let i = 0

buttons[1].addEventListener("click", (evt) => {
    evt.preventDefault()
    sliderImg[i].style.display = "none"
    i++
    if (i >= sliderImg.length){
    i = 0
}
sliderImg[i].style.display = "block"
})