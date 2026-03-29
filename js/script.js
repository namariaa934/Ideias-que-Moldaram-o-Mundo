// Timeline data
const timelineData = [
    { year: 1840, event: "Início do Segundo Reinado com D. Pedro II" },
    { year: 1850, event: "Lei Eusébio de Queirós proíbe tráfico de escravos" },
    { year: 1864, event: "Guerra do Paraguai começa" },
    { year: 1871, event: "Lei do Ventre Livre" },
    { year: 1888, event: "Lei Áurea - Abolição da escravidão" },
    { year: 1889, event: "Proclamação da República" }
];

// Render timeline
function renderTimeline() {
    const timeline = document.getElementById('timeline');
    timeline.innerHTML = timelineData.map(item => `
        <div class="timeline-item">
            <h4>${item.year}</h4>
            <p>${item.event}</p>
        </div>
    `).join('');
}

// Quiz data
const quizData = [
    {
        question: "Qual lei brasileira de 1871 determinou que filhos de escravas nasciam livres?",
        options: ["Lei Áurea", "Lei do Ventre Livre", "Lei Eusébio de Queirós", "Constituição de 1824"],
        answer: 1
    },
    {
        question: "Em que ano a escravidão foi abolida nos Estados Unidos?",
        options: ["1861", "1865", "1871", "1888"],
        answer: 1
    },
    {
        question: "Qual foi o principal modelo político influenciando o republicanismo no Brasil?",
        options: ["Império Britânico", "Estados Unidos", "França Napoleônica", "Império Russo"],
        answer: 1
    }
];

let currentQuestion = 0;

function loadQuestion() {
    const q = quizData[currentQuestion];
    document.getElementById('question').textContent = q.question;
    document.getElementById('option1').textContent = q.options[0];
    document.getElementById('option2').textContent = q.options[1];
    document.getElementById('option3').textContent = q.options[2];
    document.getElementById('option4').textContent = q.options[3];
    document.getElementById('result').textContent = '';
    document.getElementById('next').style.display = 'none';
}

function checkAnswer(selected) {
    const q = quizData[currentQuestion];
    if (selected === q.answer) {
        document.getElementById('result').textContent = 'Correto!';
        document.getElementById('result').style.color = 'green';
    } else {
        document.getElementById('result').textContent = 'Incorreto. A resposta correta é: ' + q.options[q.answer];
        document.getElementById('result').style.color = 'red';
    }
    document.getElementById('next').style.display = 'block';
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        document.getElementById('quiz-container').innerHTML = '<h3>Quiz concluído!</h3>';
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    renderTimeline();
    loadQuestion();

    document.getElementById('option1').addEventListener('click', () => checkAnswer(0));
    document.getElementById('option2').addEventListener('click', () => checkAnswer(1));
    document.getElementById('option3').addEventListener('click', () => checkAnswer(2));
    document.getElementById('option4').addEventListener('click', () => checkAnswer(3));
    document.getElementById('next').addEventListener('click', nextQuestion);
});