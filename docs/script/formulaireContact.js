const contactForm = document.querySelector('#contact form');
const verificationQuestion = document.getElementById('verification-question');
const verificationInput = document.getElementById('verification-addition');

if (contactForm && verificationQuestion && verificationInput) {
    const firstNumber = Math.floor(Math.random() * 9) + 1;
    const secondNumber = Math.floor(Math.random() * 9) + 1;
    const expectedAnswer = firstNumber + secondNumber;

    verificationQuestion.textContent = `Vérification : combien font ${firstNumber} + ${secondNumber} ?`;

    const checkAnswer = () => {
        const answerIsCorrect = Number(verificationInput.value) === expectedAnswer;
        verificationInput.setCustomValidity(answerIsCorrect ? '' : 'La réponse à l’addition est incorrecte.');
    };

    verificationInput.addEventListener('input', checkAnswer);
    contactForm.addEventListener('submit', (event) => {
        checkAnswer();
        if (!contactForm.reportValidity()) {
            event.preventDefault();
        }
    });
}
