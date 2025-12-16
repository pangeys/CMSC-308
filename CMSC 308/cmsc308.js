// Function to calculate grade
function calculateGrade(score) {
  if (score >= 90) return "A";
  else if (score >= 80) return "B";
  else if (score >= 75) return "C";
  else return "F";
}

// Closure (unique JavaScript feature)
function createMessage(name) {
  return function (grade) {
    return `${name}, your final grade is ${grade}`;
  };
}

// Main function (runs on button click)
function runProgram() {
  let studentName = document.getElementById("name").value;
  let score = Number(document.getElementById("score").value);

  let grade = calculateGrade(score);
  let messageGenerator = createMessage(studentName);

  document.getElementById("output").innerText =
    messageGenerator(grade);
}