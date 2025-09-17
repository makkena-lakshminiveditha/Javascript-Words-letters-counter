let text = document.getElementById("text")
let words = document.getElementById("words")
let letters = document.getElementById("letters")
function btn(){
    let a = text.value
    letters.textContent = "No. of letters in the sentence: " +a.length
    let b = a.split(" ");
    words.textContent = "No. of words in the sentence: " +b.length
}