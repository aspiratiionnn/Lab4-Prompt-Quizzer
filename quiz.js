// Quiz Questions Array
const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 multiplied by 7?",
        answer: "35"
    },
    {
        question: "Who is known as the Father of the Nation in India?",
        answer: "mahatma gandhi"
    },
    {
        question: "Which language is used to make web pages interactive?",
        answer: "javascript"
    }
];

// Function to run the quiz
function runQuiz() {
    let score = 0; // Initialize score

    // Loop through all the questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Take user input
        const userAnswer = prompt(quizQuestions[i].question);

        // Convert the answer to lowercase and remove extra spaces
        const normalizedAnswer = userAnswer === null
            ? ""
            : userAnswer.toLowerCase().trim();

        // Check the answer
        if (normalizedAnswer === quizQuestions[i].answer) {
            alert("Correct answer!");
            score++;
        } else {
            alert("Wrong answer! The correct answer is: " + quizQuestions[i].answer);
        }
    }

    // Display the final score
    alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length);
}

// Start the quiz
runQuiz();
