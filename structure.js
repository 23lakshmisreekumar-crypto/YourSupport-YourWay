console.log("JS is connected");
document.getElementById("START_BUTTON").addEventListener("click", function() {
    document.getElementById("barriers").scrollIntoView({ behavior: "smooth" });
});
function showBarrier(barrier) {

    console.log("Button clicked:", barrier);

    const information = document.getElementById("barrier-info");

    console.log(information);

    if (barrier === "privacy") {

        information.innerHTML = `
            <h3>Concerned about privacy</h3>
            <p>
                Someone might hesitate to seek support because
                they are unsure who will know about their situation
                or how their information will be handled.
                Understanding confidentiality can help people
                make informed decisions about accessing support.
            </p>
        `;

    } else if (barrier === "independence") {

        information.innerHTML = `
            <h3>Wanting to manage things independently</h3>
            <p>
                Someone might feel that asking for help means
                they cannot manage their own difficulties.
                However, seeking support can be a personal choice
                and does not mean giving up independence.
            </p>
        `;

    }
}
function checkAnswers() {
    const correctAnswers = {
        q1: {
            answer: "b",
            explanation: "Confidentiality means that information is handled privately. However, there can be exceptions when safeguarding concerns arise."
        },
        q2: {
            answer: "a",
            explanation: "Anonymity means your identity is not known or required. This is different from confidentiality, where a service may know who you are but handles your information privately."
        },
        q3: {
            answer: "d",
            explanation: "A trusted teacher, guidance counsellor or year head may be able to help you access support in school."
        },
        q4: {
            answer: "b",
            explanation: "Asking for support does not mean you have lost your independence. You can choose to seek guidance while still making your own decisions."
        }
    };
    let score = 0;
    let feedback = "";
    for (let question in correctAnswers) {
        const selectedAnswer = document.querySelector(
            `input[name="${question}"]:checked`
        );
        const correctAnswer = correctAnswers[question];
        feedback += `<div class="answer-feedback">`;
        if (!selectedAnswer) {
            feedback += `
                <h4>Question ${question.slice(1)}: Not answered</h4>
                <p><strong>Correct answer:</strong> ${correctAnswer.answer.toUpperCase()}</p>
                <p>${correctAnswer.explanation}</p>
            `;
        } else if (selectedAnswer.value === correctAnswer.answer) {
            score++;
            feedback += `
                <h4>Question ${question.slice(1)}: Correct!</h4>
                <p>${correctAnswer.explanation}</p>
            `;
        } else {
            feedback += `
                <h4>Question ${question.slice(1)}: Not quite!</h4>
                <p><strong>Correct answer:</strong> ${correctAnswer.answer.toUpperCase()}</p>
                <p>${correctAnswer.explanation}</p>
            `;
        }
        feedback += `</div>`;
    }
    document.getElementById("quiz-result").innerHTML =
        `<h3>You scored ${score} out of 4!</h3>` + feedback;
}