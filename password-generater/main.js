const characters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "~",
  "`",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "-",
  "+",
  "=",
  "{",
  "[",
  "}",
  "]",
  ",",
  "|",
  ":",
  ";",
  "<",
  ">",
  ".",
  "?",
  "/",
]

const generateBtn = document.querySelector(".btn-generate")
const passwordBtn = document.querySelectorAll(".btn-password")

const passwordLength = 15

function randomCharacters() {
  const randomIndex = Math.floor(Math.random() * characters.length)
  return characters[randomIndex]
}

function generatePassword() {
  let password = ""

  for (let i = 0; i < passwordLength; i++) {
    password += randomCharacters()
  }

  return password
}

function generatePasswords() {
  passwordBtn[0].textContent = generatePassword()
  passwordBtn[1].textContent = generatePassword()

  passwordBtn[0].classList.add("show")
  passwordBtn[1].classList.add("show")
}

generateBtn.addEventListener("click", generatePasswords)
