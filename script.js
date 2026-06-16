// Initial array of flashcards
let flashcards = [
    { question: "What is the capital of France?", answer: "Paris" },
    { question: "What does HTML stand for?", answer: "HyperText Markup Language" },
    { question: "What is 5 + 7?", answer: "12" }
];

let currentIndex = 0;

// DOM Elements
const flashcard = document.getElementById('flashcard');
const cardFront = document.getElementById('cardFront');
const cardBack = document.getElementById('cardBack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const flipBtn = document.getElementById('flipBtn');

const flashcardForm = document.getElementById('flashcardForm');
const questionInput = document.getElementById('questionInput');
const answerInput = document.getElementById('answerInput');
const saveBtn = document.getElementById('saveBtn');
const deleteBtn = document.getElementById('deleteBtn');

// Initialize view
updateCardDisplay();

// Function to update user interface based on current card index
function updateCardDisplay() {
    // Ensure card reset animation state when shifting indices
    flashcard.classList.remove('flipped');
    flipBtn.textContent = "Show Answer";

    if (flashcards.length === 0) {
        cardFront.textContent = "No flashcards available. Add one below!";
        cardBack.textContent = "";
        deleteBtn.style.display = "none";
        saveBtn.textContent = "Add Flashcard";
        return;
    }

    // Load active index values
    cardFront.textContent = flashcards[currentIndex].question;
    cardBack.textContent = flashcards[currentIndex].answer;

    // Load values into the inputs for quick editing
    questionInput.value = flashcards[currentIndex].question;
    answerInput.value = flashcards[currentIndex].answer;
    
    // UI adjustment for updating/deleting an existing card context
    saveBtn.textContent = "Update Current Card";
    deleteBtn.style.display = "inline-block";
}

// Flip Card Action
flipBtn.addEventListener('click', () => {
    if (flashcards.length === 0) return;
    
    flashcard.classList.toggle('flipped');
    if (flashcard.classList.contains('flipped')) {
        flipBtn.textContent = "Show Question";
    } else {
        flipBtn.textContent = "Show Answer";
    }
});

// Flip card by clicking directly on it
flashcard.addEventListener('click', () => {
    flipBtn.click();
});

// Navigation Logic
nextBtn.addEventListener('click', () => {
    if (flashcards.length === 0) return;
    currentIndex = (currentIndex + 1) % flashcards.length;
    updateCardDisplay();
});

prevBtn.addEventListener('click', () => {
    if (flashcards.length === 0) return;
    currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
    updateCardDisplay();
});

// Create or Update Flashcard Form Submit
flashcardForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const inputQ = questionInput.value.trim();
    const inputA = answerInput.value.trim();

    if (flashcards.length === 0) {
        // If empty, add a completely new card
        flashcards.push({ question: inputQ, answer: inputA });
        currentIndex = 0;
    } else {
        // Otherwise, update current card matching fields
        flashcards[currentIndex] = { question: inputQ, answer: inputA };
    }

    updateCardDisplay();
});

// Delete Flashcard Event
deleteBtn.addEventListener('click', () => {
    if (flashcards.length === 0) return;

    // Remove item at current index
    flashcards.splice(currentIndex, 1);

    // Readjust index constraint boundaries
    if (currentIndex >= flashcards.length && flashcards.length > 0) {
        currentIndex = flashcards.length - 1;
    } else if (flashcards.length === 0) {
        currentIndex = 0;
        questionInput.value = "";
        answerInput.value = "";
    }
    
    updateCardDisplay();
});