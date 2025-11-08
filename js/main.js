const hello = document.querySelector(".hello")
const l1 = document.querySelector(".l1");
const l6 = document.querySelector(".l6");
const g1 = document.querySelector(".g1");
const current = JSON.parse(localStorage.getItem("current"))

hello.textContent = "Hi " + current["name"] + ","

l1.textContent = "שלום " + current["name"]

l6.textContent = "ניקוד מקסימלי: " + current.points 

g1.addEventListener("click", ()=>{
    window.location.href="../html/project1.html"
})