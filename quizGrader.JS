const prompt = require('prompt-sync')();
let numberOfStudents = Number(prompt("Enter number of students: "));
let numberOfQuizzes = Number(prompt("Enter number of quizzes: "));
let  scores = [];
for (let num = 0; num < numberOfStudents; num++) {
    scores[num] = [];
    console.log("Students" + (num + 1) +" ");
    for (let digit = 0; digit < numberOfQuizzes; digit++) {
        let score = Number(prompt("Score for Quiz " + (digit + 1) + ": "));
        while (score < 0 || score > 100) {
            score = Number(prompt("Score must be 0 to 100. Enter again for Quiz " + (digit + 1) + ": "));
        }
        scores[num][digit] = score;
    }
}

console.log("QUIZ GRADE REPORT");
for (num = 0; num < numberOfStudents; num++) {
    let total = 0;
    for (let digit = 0; digit < numberOfQuizzes; digit++) {
        total = total + scores[num][digit];
    }
    let average = total / numberOfQuizzes;
    console.log("Student " + (num + 1) + "average: " + average);
}
let bestQuiz = 1;
let bestAverage = 0;
for (let digit = 0; digit < numberOfQuizzes; digit++) {
    let total = 0;
    for (let num = 0; num < numberOfStudents; num++) {
        total = total + scores[num][digit];
    }
    let average = total / numberOfStudents;
    console.log("Quiz " + (digit + 1) + "average: " + average);
    if (average > bestAverage) {
        bestAverage = average;
        bestQuiz = digit + 1;
    }
}
console.log("Best quiz: Quiz" + bestQuiz + "(avg" + bestAverage + ")");
