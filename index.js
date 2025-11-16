let text = document.getElementById("text");
let btn = document.getElementById("btn");
let bod = document.getElementById("bod");

btn.addEventListener("click",()=>{
    bod.classList.toggle("bg-black");
    text.classList.toggle("text-white");
    btn.classList.toggle("bg-black");
})