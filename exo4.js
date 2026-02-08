
//My first attempt but it didn't work well with multiple questions
// I kept getting stuck on the first question only and when i moved onto the next, problems would arise
//So I looked for help from GPT but it didnt work or used arrays and stuff I didnt understand.
//So I asked GPT how I should approach it and then coded it myself and it suggested using functions and just calling them back when needed.
//Admittedly the final code is a mix of my own and GPT's code but I understand how it works now and I could explain it if asked.

                                        //First messy try

// const displaymsg = document.querySelector('#display');
// const question = document.querySelector('#question');
// const questionText = document.querySelector('#questionText');
// const btn = document.querySelector('#button');
// const answerInput = document.querySelector('#answer');

// let showingResult = false; 

// btn.addEventListener('click', () => {
//     if (showingResult === true) {
//     document.querySelector('body').style.backgroundColor = 'white';
  
//     displaymsg.textContent = 'Click the button to see the answer!';
//     questionText.textContent = 'What color do you get when you mix blue and yellow?';
//     answerInput.style.color = 'black';
//     displaymsg.style.color = 'black';

//     answerInput.value = '';
//     answerInput.style.display = 'block';
//     console.log(answerInput.value);
//      if (answerInput.value === 'green') {
//         displaymsg.textContent = `I love ${answerInput.value}, but this is all I coded for, so you win!`;
//         displaymsg.style.color = `white`;
//         document.querySelector('body').style.backgroundColor = 'green';
//         question.style.color = 'green';
//         btn.style.display = 'none';
//         answerInput.style.display = 'none';
//         showingResult = true;
        
//         } else {
//         displaymsg.textContent = `Sorry, ${answerInput.value} is not the correct answer :(`;
//         displaymsg.style.color = `red`;
//     }

//         btn.textContent = 'Show Answer';
//         showingResult = false;
//         return;
//         }
       
//     });
    
// btn.addEventListener('click', () => {

//     const answer = answerInput.value;
//     console.log(answer);
//     if (answer === 'purple') {
//         displaymsg.textContent = `${answer}, is such a pretty color, you are correct!`;
//         displaymsg.style.color = `white`;
//         document.querySelector('body').style.backgroundColor = 'purple';
//         question.style.color = 'purple';
//         btn.textContent = 'Next Question!';
//         answerInput.style.display = 'none';
//         showingResult = true; 
        
//         } else{
//         displaymsg.textContent = `Sorry, ${answer} is not the correct answer :(`;
//         displaymsg.style.color = `red`;
//     }
// });


                                        //GPT original SOLUTION

// const displaymsg = document.querySelector('#display');
// const questionText = document.querySelector('#questionText');
// const btn = document.querySelector('#button');
// const answerInput = document.querySelector('#answer');

// let currentQuestion = 1;
// let awaitingAnswer = true;

// const questions = [
//   {
//     text: 'What color do you get when you mix red and blue?',
//     answer: 'purple',
//     bgColor: 'purple',
//     textColor: 'purple',
//   },
//   {
//     text: 'What color do you get when you mix blue and yellow?',
//     answer: 'green',
//     bgColor: 'green',
//     textColor: 'green',
//   }
// ];

// // Initialize first question
// function loadQuestion(index) {
//   const q = questions[index];
//   questionText.textContent = q.text;
//   questionText.style.color = 'black';
//   displaymsg.textContent = 'Type your answer and click the button!';
//   displaymsg.style.color = 'black';
//   answerInput.value = '';
//   answerInput.style.display = 'inline-block';
//   btn.textContent = 'Submit Answer';
//   btn.style.display = 'inline-block';
//   document.body.style.backgroundColor = 'white';
//   awaitingAnswer = true;
// }

// loadQuestion(currentQuestion - 1);

// btn.addEventListener('click', () => {
//   if (!awaitingAnswer) {
//     // Move to next question
//     currentQuestion++;
//     if (currentQuestion > questions.length) {
//       displaymsg.textContent = 'Quiz finished!';
//       btn.style.display = 'none';
//       answerInput.style.display = 'none';
//       return;
//     }
//     loadQuestion(currentQuestion - 1);
//     return;
//   }

//   const userAnswer = answerInput.value.toLowerCase().trim();
//   if (!userAnswer) return; // do nothing if empty

//   const q = questions[currentQuestion - 1];

//   if (userAnswer === q.answer) {
//     displaymsg.textContent = `${userAnswer} is correct!`;
//     displaymsg.style.color = 'white';
//     questionText.style.color = q.textColor;
//     document.body.style.backgroundColor = q.bgColor;
//     btn.textContent = 'Next Question';
//     answerInput.style.display = 'none';
//     awaitingAnswer = false;
//   } else {
//     displaymsg.textContent = `Sorry, ${userAnswer} is not correct.`;
//     displaymsg.style.color = 'red';
//   }
// });


//                                        //Final working code

const displaymsg = document.querySelector('#display');
const questionText = document.querySelector('#questionText');
const btn = document.querySelector('#button');
const answerInput = document.querySelector('#answer');

let questionNbr = 0; 
let awaitingAnswer = true; // true if waiting for user input

function index() {
    questionText.textContent = 'Test your color knowledge! Click the button to start. (^_^)';
    questionText.style.color = 'black';
    answerInput.style.display = 'none';
    btn.textContent = 'Start';
    btn.style.display = 'block';
    document.body.style.backgroundColor = 'white';
    awaitingAnswer = false;
}

function Question1() {
    questionText.textContent = 'What color do you get when you mix red and blue?';
    questionText.style.color = 'black';
    displaymsg.textContent = 'Type your answer and click the button';
    displaymsg.style.color = 'black';
    answerInput.value = '';
    answerInput.style.display = 'block';
    btn.textContent = 'Answer';
    btn.style.display = 'block';
    document.body.style.backgroundColor = 'white';
    awaitingAnswer = true;
}

function Question2() {
    questionText.textContent = 'What color do you get when you mix blue and yellow?';
    questionText.style.color = 'black';
    displaymsg.textContent = 'Type your answer and click the button';
    displaymsg.style.color = 'black';
    answerInput.value = '';
    answerInput.style.display = 'block';
    btn.textContent = 'Answer';
    btn.style.display = 'block';
    document.body.style.backgroundColor = 'white';
    document.querySelector('h1').style.color = 'black';
    awaitingAnswer = true;
}

//start with the welcome page
index();
btn.addEventListener('click', () => {
    if (!awaitingAnswer) {
        if (questionNbr === 0) {
            questionNbr = 1;
        Question1();
        return;
    }};
   

//Display first question
    if (!awaitingAnswer) {
        // Move to next question
        if (questionNbr === 0) {
            questionNbr = 1;
            Question1();
            return;
        }
        if (questionNbr === 1) {
            questionNbr = 2;
            Question2();
        } else {
            questionText.textContent = '';
            displaymsg.textContent = 'That was all I coded for, so you win! (yey!)';
            btn.style.display = 'none';
            answerInput.style.display = 'none';
        }
        return;
    }

    const answer = answerInput.value;
    if (!answer) return; // do nothing if input is empty

    if (questionNbr === 1) {
        if (answer === 'purple') {
            displaymsg.textContent = `${answer} is such a pretty color, you are correct!`;
            questionText.textContent = '';
            displaymsg.style.color = 'white';
            // questionText.style.color = 'purple';
            document.body.style.backgroundColor = 'purple';
            btn.textContent = 'Next Question';
            answerInput.style.display = 'none';
            document.querySelector('h1').style.color = 'white';
            awaitingAnswer = false;
        } else {
            displaymsg.textContent = `Sorry, ${answer} is not correct. >(>_<)`;
            displaymsg.style.color = 'red';
        }
    } else if (questionNbr === 2) {
        if (answer === 'green') {
            displaymsg.textContent = `This shade of ${answer} is my favorite`;
            displaymsg.style.color = 'white';
            questionText.textContent = '';
            document.body.style.backgroundColor = 'rgb(85, 107, 47)';
            btn.style.display = 'block';
            btn.textContent = 'Next Question';
            answerInput.style.display = 'none';
            document.querySelector('h1').style.color = 'white';
            awaitingAnswer = false;
        } else {
            displaymsg.textContent = `Sorry, ${answer} is not correct.`;
            displaymsg.style.color = 'red';
        }
    }
});

answerInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    btn.click();
  }
});

