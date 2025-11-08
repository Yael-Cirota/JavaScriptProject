
const left = document.querySelector(".left");
const timer = document.querySelector(".timer");
const l1 = document.querySelector(".l1");
const point = document.querySelector(".points")
const current = JSON.parse(localStorage.getItem("current"))
const DataArray = JSON.parse(localStorage.getItem("players"))
let timerID
let Cpoint = 0

//מערך אימוגים 
const emogi = ["😉", "😂", "😍", "😎", "😘", "😜", "🤗", "😃", "😵", "🥰", "🤩", "😝"];
// ,"🫠","😋","🙂","😌","🙃","😏","😙","😇","🤑","🙂‍↔️","🤫","🥳"
const cardsNum = new Array(24); // לא מאותחל מראש לערכים לא חוקיים
const cards = []
let boolArr = [false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false]

const reset = () => {
  for (let i = 0; i < cards.length; i++) {
    cards[i].remove()
  }
  Cpoint = 0
}

const win = () => {
  left.style.width = "75vw"
  for (let i = 0; i < cards.length; i++) {
    cards[i].classList.add("victory-animation");
  }
  clearInterval(timerID)

  if (Cpoint > current.points) {
    current.points = Cpoint
    localStorage.setItem("current", JSON.stringify(current))
  }

  for (let i = 0; i < DataArray.length; i++) {
    if (DataArray[i].name === current.name) {
      DataArray[i].point = current.point
      localStorage.setItem("players", JSON.stringify(DataArray))
      break
    }
  }

  setTimeout(() => {
    window.location.href = "../html/main.html"
  }, 8000)
}

const isTrue = (a, b, emojiIndex) => {
  cards[a].classList.add("green-animation");
  cards[b].classList.add("green-animation");
  cards[a].removeEventListener("click", myEvent);
  cards[b].removeEventListener("click", myEvent);
  // החזרה לאימוגי כי אם היה באמצע אנימציה אדומה יחזור לתמונת רקע
  cards[a].addEventListener('animationend', () => {
    cards[a].style.backgroundImage = "none"
    cards[b].style.backgroundImage = "none"
    cards[a].textContent = emogi[emojiIndex]
    cards[b].textContent = emogi[emojiIndex]
  });
  Cpoint = Cpoint + 5
  point.textContent = "צברת " + Cpoint + " נקודות"
  boolArr[b] = true
  boolArr[a] = true
  let i
  //בדיקה אם הגעתי לנצחון
  for (i = 0; i < boolArr.length; i++)
    if (!boolArr[i])
      break
  if (i == boolArr.length)
    win()
}

const isFalse = (a, b) => {
  cards[a].classList.add("red-animation");
  cards[b].classList.add("red-animation");
  cards[a].addEventListener('animationend', () => {
    if (boolArr[a] === false && boolArr[b] === false) {
      cards[a].classList.remove('red-animation');
      cards[a].textContent = ""
      cards[a].style.backgroundImage = "url('../images/emojys.png')"
      cards[b].classList.remove('red-animation');
      cards[b].textContent = ""
      cards[b].style.backgroundImage = "url('../images/emojys.png')"
    }
  });

}

const check = (a, b, emojiIndex) => {
  if (cardsNum[a] === cardsNum[b]) {
    isTrue(a, b, emojiIndex)
  }
  else {
    isFalse(a, b, emojiIndex)
  }
  setTimeout(() => { count = 0 }, 800)
}

let a
let count = 0
//בלחיצה על כרטיס
const myEvent = (event) => {
  if (count == 2) {
    return
  }
  const card = event.target;
  card.style.backgroundImage = "none"
  if (count < 2) {
    const emojiIndex = parseInt(card.dataset.emoji);
    card.textContent = emogi[emojiIndex];
    count++
    if (count === 1) {
      a = parseInt(card.dataset.index)
    }
    if (count === 2 && a != parseInt(card.dataset.index)) {
      const b = parseInt(card.dataset.index)
      console.log();
      check(a, b, emojiIndex)

    }
    else if (count === 2)
      count--
  }
}

const createCard = (num) => {
  const newDiv = document.createElement("div")
  newDiv.className = "card"
  newDiv.dataset.emoji = num;
  newDiv.style.backgroundImage = "url('../images/emojys.png')"
  newDiv.style.backgroundColor = "black"
  newDiv.style.backgroundSize = "cover"
  newDiv.style.width = "10vw"
  newDiv.style.height = "10vw"
  newDiv.style.color = "white"
  newDiv.style.fontSize = "7vw"
  newDiv.addEventListener("click", myEvent)
  console.log("יצירת כרטיס");
  left.append(newDiv)
  return newDiv
}

const start = () => {
  reset()
  ind = 0
  arr = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  for (let i = 0; i < cardsNum.length; i++) {
    cardsNum[i] = Math.floor(Math.random() * emogi.length)
    while (arr[cardsNum[i]] === 2)
      cardsNum[i] = Math.floor(Math.random() * emogi.length)
    arr[cardsNum[i]] += 1
    let x = createCard(cardsNum[i], i)
    x.dataset.index = i
    cards[i] = x
  }
  let Tcount = 120
  timerID = setInterval(() => {
    Tcount--
    timer.textContent = "נשאר עוד " + Tcount + " שניות"
    if (Tcount === 0)
      clearInterval(timerID)
  }, 1000)
  setTimeout(() => {
    if (Cpoint > current.points) {
      current.points = Cpoint
      localStorage.setItem("current", JSON.stringify(current))
    }

    for (let i = 0; i < DataArray.length; i++) {
      if (DataArray[i].name === current.name) {
        DataArray[i].point = current.point
        localStorage.setItem("players", JSON.stringify(DataArray))
        break
      }
    }
    const res = confirm("נכשלת, נסה שוב")
    clearInterval(timerID)
    reset()
    if (res)
      start()
    else
      window.location.href = "../html/main.html"
  }, 120000)
}

l1.textContent = "שלום " + current["name"]
start()


