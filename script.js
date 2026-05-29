const words = {
easy: [
"CAT","DOG","LOVE","PINK","BLUE","SUN","MOON","STAR","BOOK","TREE",
"BIRD","FISH","BALL","CAKE","MILK","DUCK","LION","FROG","BEAR","APPLE",
"HAPPY","SMILE","HEART","CLOUD","SLEEP","DREAM","JUICE","MUSIC","DANCE","PARTY",
"SWEET","CANDY","FLOWER","KITTY","BABY"
],

medium: [
"FLOWER","KITTEN","SPARKLE","RAINBOW","CLOUD","BANANA","POPCORN","ICECREAM","SUNSHINE","UNICORN",
"DIAMOND","BUBBLES","CUPCAKE","VACATION","NOTEBOOK","ELEPHANT","BUTTER","PENGUIN","SANDWICH","PANCAKE",
"LAVENDER","BASEBALL","TREASURE","CHICKEN","STRAWBER","MOUNTAIN","PAINTING","FRIENDLY","CHOCOLATE","SNOWBALL",
"BIRTHDAY","CARNIVAL","JELLYBEAN","MILKSHAKE","HEADPHONE"
],

hard: [
"BUTTERFLY","CHOCOLATE","STRAWBERRY","VALENTINE","WONDERFUL","ADVENTURE","WATERMELON","NOTEBOOKS","CELEBRATE","DISCOVERY",
"FIREFLIES","STARLIGHT","FRIENDSHIP","HELICOPTER","BASKETBALL","SUNFLOWERS","CHEESEBURGER","SKATEBOARD","BEAUTIFUL","CROCODILE",
"MOTORCYCLE","PHOTOGRAPHY","NEIGHBORHOOD","UNDERWATER","MASTERPIECE","TELESCOPE","DRAGONFLY","EXCELLENT","VOLCANOES","HAPPINESS",
"LADYBUGS","MARSHMALLOW","PLAYGROUND","THUNDERSTORM","RAINBOWS"
]
};

const grid = document.getElementById("grid");
const currentWordEl = document.getElementById("currentWord");
const modeTitle = document.getElementById("modeTitle");
const message = document.getElementById("message");

let currentMode = localStorage.getItem("mode") || "easy";
let currentWord = localStorage.getItem("word") || "";
let foundWords = JSON.parse(localStorage.getItem("foundWords")) || [];

let gridSize = 8;
let selectedCells = [];
let selectedWord = "";

function updateGridSize() {
if (currentMode === "easy") gridSize = 8;
if (currentMode === "medium") gridSize = 10;
if (currentMode === "hard") gridSize = 12;
}

function randomLetter() {
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
return letters[Math.floor(Math.random() * letters.length)];
}

function chooseWord() {

const availableWords = words[currentMode].filter(
word => !foundWords.includes(word)
);

if (availableWords.length === 0) {
foundWords = [];
localStorage.setItem("foundWords", JSON.stringify(foundWords));
}

const usableWords = words[currentMode].filter(
word => !foundWords.includes(word)
);

currentWord = usableWords[
Math.floor(Math.random() * usableWords.length)
];

localStorage.setItem("word", currentWord);
}

function createGrid() {

grid.innerHTML = "";

grid.style.gridTemplateColumns = `repeat(${gridSize}, 45px)`;

const totalCells = gridSize * gridSize;

let letters = [];

for (let i = 0; i < totalCells; i++) {
letters.push(randomLetter());
}

let startRow = Math.floor(Math.random() * gridSize);

let maxStartCol = gridSize - currentWord.length;

if (maxStartCol < 0) {
maxStartCol = 0;
}

let startCol = Math.floor(Math.random() * (maxStartCol + 1));

for (let i = 0; i < currentWord.length; i++) {

const index = startRow * gridSize + startCol + i;

if (index < letters.length) {
letters[index] = currentWord[i];
}
}

letters.forEach((letter) => {

const cell = document.createElement("div");

cell.classList.add("cell");

cell.textContent = letter;

cell.addEventListener("click", () => {

if (cell.classList.contains("correct")) {
return;
}

if (cell.classList.contains("selected")) {

cell.classList.remove("selected");

selectedCells = selectedCells.filter(
c => c !== cell
);

} else {

cell.classList.add("selected");

selectedCells.push(cell);
}

selectedWord = selectedCells
.map(c => c.textContent)
.join("");

checkWord();
});

grid.appendChild(cell);
});
}

function checkWord() {

if (selectedWord === currentWord) {

selectedCells.forEach(cell => {
cell.classList.remove("selected");
cell.classList.add("correct");
});

foundWords.push(currentWord);

localStorage.setItem(
"foundWords",
JSON.stringify(foundWords)
);

showMessage();

setTimeout(() => {

chooseWord();

currentWordEl.textContent = currentWord;

createGrid();

selectedCells = [];
selectedWord = "";

}, 2500);
}

if (
selectedWord.length >= currentWord.length &&
selectedWord !== currentWord
) {

selectedCells.forEach(cell => {
cell.classList.remove("selected");
});

selectedCells = [];
selectedWord = "";
}
}

function showMessage() {

message.classList.remove("animate");

void message.offsetWidth;

message.classList.add("animate");
}

function setMode(mode) {

currentMode = mode;

localStorage.setItem("mode", mode);

updateGridSize();

chooseWord();

modeTitle.textContent =
mode.charAt(0).toUpperCase() + mode.slice(1) + " Mode";

currentWordEl.textContent = currentWord;

createGrid();
}

updateGridSize();

if (!currentWord) {
chooseWord();
}

modeTitle.textContent =
currentMode.charAt(0).toUpperCase() + currentMode.slice(1) + " Mode";

currentWordEl.textContent = currentWord;

createGrid();
