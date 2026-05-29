// ============================================================
// Task 1 — Variables & Data Types
// ============================================================

let firstName = "Mitchel";
let lastName = "Okoh";
let age = 20;
let studentId = "STU-00123";
const gpa = 3.8;          // const because GPA should never change
let isEnrolled = true;
let graduationDate = null;

console.log("--- Task 1: Student Profile ---");
console.log("First Name:", firstName);
console.log("Last Name:", lastName);
console.log("Age:", age);
console.log("Student ID:", studentId);
console.log("GPA:", gpa);
console.log("Is Enrolled:", isEnrolled);
console.log("Graduation Date:", graduationDate);

// Reassign firstName to a nickname
firstName = "Mitch";
console.log("Nickname (firstName reassigned):", firstName);


// ============================================================
// Task 2 — Operators
// ============================================================

console.log("\n--- Task 2: Score Tracker ---");

let totalScore = 0;
console.log("Initial totalScore:", totalScore);

// First test: student scores 45
totalScore += 45;
console.log("After first test (+45):", totalScore);

// Second test: student scores 30
totalScore += 30;
console.log("After second test (+30):", totalScore);

// Deduct 5 marks due to an error
totalScore -= 5;
console.log("After deduction (-5):", totalScore);

// Score is doubled for a bonus round
totalScore *= 2;
console.log("After bonus round (x2):", totalScore);

// Add 1 point using the increment operator
totalScore++;
console.log("After increment (++):", totalScore);

// Remainder when totalScore is divided by 7
console.log("Remainder (totalScore % 7):", totalScore % 7);


// ============================================================
// Task 3 — Type Conversion
// ============================================================

console.log("\n--- Task 3: Type Conversion ---");

let studentAge = "19";
let examScore = "74.5";
let passMark = "50";
let studentName = 101;

// Using parseInt because studentAge is a whole number (no decimals needed)
studentAge = parseInt(studentAge);
console.log("studentAge →", typeof studentAge, studentAge);

// Using parseFloat because examScore is a decimal number
examScore = parseFloat(examScore);
console.log("examScore →", typeof examScore, examScore);

// Using Number() as required by the task for passMark
passMark = Number(passMark);
console.log("passMark →", typeof passMark, passMark);

// Using String() to convert the number 101 to a string
studentName = String(studentName);
console.log("studentName →", typeof studentName, studentName);

// Check if examScore is greater than passMark
console.log("examScore > passMark:", examScore > passMark);


// ============================================================
// Task 4 — Conditional Statements
// ============================================================

console.log("\n--- Task 4A: Grading System ---");

function getGrade(score) {
  let grade;
  if (score >= 70) {
    grade = "A — Distinction";
  } else if (score >= 60) {
    grade = "B — Merit";
  } else if (score >= 50) {
    grade = "C — Pass";
  } else if (score >= 40) {
    grade = "D — Near Pass";
  } else {
    grade = "F — Fail";
  }
  console.log(`Score: ${score} | Grade: ${grade}`);
}

getGrade(73);   // A — Distinction
// getGrade(65);   // B — Merit
// getGrade(55);   // C — Pass
// getGrade(43);   // D — Near Pass
// getGrade(30);   // F — Fail

getGrade(65);
getGrade(38);

console.log("\n--- Task 4B: Month Switch ---");

function getMonthName(monthNumber) {
  switch (monthNumber) {
    case 1:  console.log(monthNumber + " → January");   break;
    case 2:  console.log(monthNumber + " → February");  break;
    case 3:  console.log(monthNumber + " → March");     break;
    case 4:  console.log(monthNumber + " → April");     break;
    case 5:  console.log(monthNumber + " → May");       break;
    case 6:  console.log(monthNumber + " → June");      break;
    case 7:  console.log(monthNumber + " → July");      break;
    case 8:  console.log(monthNumber + " → August");    break;
    case 9:  console.log(monthNumber + " → September"); break;
    case 10: console.log(monthNumber + " → October");   break;
    case 11: console.log(monthNumber + " → November");  break;
    case 12: console.log(monthNumber + " → December");  break;
    default: console.log(monthNumber + " → Invalid month number");
  }
}

getMonthName(3);   // March
getMonthName(7);   // July
getMonthName(15);  // Invalid
