
const form = document.querySelector("form")
const names = document.querySelector(".t1")
const passwords = document.querySelector(".t2")
const verification = document.querySelector(".t3")
const exist = document.querySelector(".exist")
const attention = document.querySelector(".attention")
const attention2 = document.querySelector(".attention2")
// const l1 = document.querySelector(".l1");

players = []
let ind = 0

form.addEventListener("submit", (event) => {
    console.log("submit")
    event.preventDefault()
    const player = localStorage.getItem("players")
    if (player) {
        CurrentData = JSON.parse(player)
        console.log("out")
        for (let i = 0; i < CurrentData.length; i++) {
            if (CurrentData[i]["name"] === names.value && CurrentData[i]["password"] === passwords.value) {
                console.log("in" + names.value + passwords.value)
                exist.style.display = "block"
            }
        }
    }
    if (passwords.value.length < 8) {
        attention.style.display = "block"
    }
    if (verification.value != passwords.value) {
        attention2.style.display = "block"
    }
    else {
        const obj = {
            name: names.value,
            password: passwords.value,
            points: 0
        }
        console.log(obj)
        const existingData = localStorage.getItem("players");

        let dataArray = [];
        console.log("out")
        if (existingData) {
            console.log("in")
            dataArray = JSON.parse(existingData);
        }
        console.log(dataArray)
        dataArray.push(obj);
        localStorage.setItem("players", JSON.stringify(dataArray))
        const current = JSON.stringify({name: names.value,
                                        points:0 });
        localStorage.setItem("current", current)
        window.location.href = "../html/main.html"
    }
})

// const current = JSON.parse(localStorage.getItem("current"))
// l1.textContent = "שלום " + current["name"]
