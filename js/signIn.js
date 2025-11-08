
const form = document.querySelector("form")
const names = document.querySelector(".t1")
const passwords = document.querySelector(".t2")
const attention = document.querySelector(".attention")
// const l1 = document.querySelector(".l1");

players = []
let ind = 0

form.addEventListener("submit", (event) => {
    const existingData = localStorage.getItem("players");
    const obj = {
        name: names.value,
        password: passwords.value
    }
    let dataArray = [];
    if (existingData) {
        dataArray = JSON.parse(existingData);
    }
    let i
    for (i = 0; i < dataArray.length; i++) {
        console.log(dataArray[i])
        if (dataArray[i].name === obj.name && dataArray[i].password === obj.password) {
            break
        }
    }
    if (i === dataArray.length) {
        attention.style.display = "block"
        event.preventDefault()
    }
    else {
        attention.style.display = "none"
        console.log("in")
        const current = JSON.stringify({name: names.value,
                                        points:dataArray[i].points });
        localStorage.setItem("current",current)
        window.location.href="../html/main.html"
    }
})

// const current = JSON.parse(localStorage.getItem("current"))
// l1.textContent = "שלום " + current["name"]