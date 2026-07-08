let main = document.getElementById('mainImg');
let container = document.querySelector('.container');

function changePhone(source = "imgs/0.png")
{
    main.src = source;
    localStorage.setItem("phone", source)
}
function changeColor(color = "#000000")
{
    container.style.background = color;
    localStorage.setItem("color", color)
}
onload = () => {
    changeColor(localStorage.getItem("color"))
    changePhone(localStorage.getItem("phone"))
}