// words that will be replaced with easier words

const replacements = {
    "utilization": "use",
    "significantly": "greatly",
    "contemporary": "modern",
    "demonstrate": "show",
    "approximately": "about",
    "purchase": "buy",
    "assist": "help",
    "require": "need",
    "obtain": "get",
    "commence": "start",
    "terminate": "end",
    "sufficient": "enough",
    "numerous": "many",
    "individual": "person",
    "additional": "extra",
    "attempt": "try",
    "important": "needed",
    "difficult": "hard",
    "complete": "finish",
    "communicate": "talk",
    "information": "details",
    "necessary": "needed",
    "frequently": "often",
    "requirement": "need",
    "select": "choose",
    "construct": "build",
    "discover": "find",
    "explain": "describe"
};

const textInput = document.getElementById("textInput");
const textOutput = document.getElementById("textOutput");
const wordCount = document.getElementById("wordCount");
const runButton = document.getElementById("runButton");
const clearButton = document.getElementById("clearButton");

// update the word counter when the user types

function countWords() {
    const text = textInput.value;
    const words = text.trim() === "" ? [] : text.trim().split(/\s+/);
    const characters = text.length;
    const sentences = (text.match(/[.!?]/g) || []).length;

    wordCount.textContent =
        "Words: " + words.length +
        " | Characters: " + characters +
        " | Sentences: " + sentences;
}

// replace difficult words with easier words

function simplifyText(text) {
    for (const difficult in replacements) {
        const simple = replacements[difficult];
        const pattern = new RegExp("\\b" + difficult + "\\b", "gi");
        text = text.replace(pattern, simple);
    }

    return text;
}

// run the simplifier

function runText() {
    const text = textInput.value.trim();

    if (text === "") {
        textOutput.value = "Please enter some text first.";
        return;
    }

    textOutput.value = simplifyText(text);
}

// clear both text boxes

function clearText() {
    textInput.value = "";
    textOutput.value = "";
    countWords();
}

textInput.addEventListener("input", countWords);
runButton.addEventListener("click", runText);
clearButton.addEventListener("click", clearText);
