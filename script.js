function calculateGrade() {
  const marksInput = document.getElementById("marks").value;
  const resultDiv = document.getElementById("display-result");
  const gradeElement = document.getElementById("grade");
  const messageElement = document.getElementById("message");

  const marks = parseFloat(marksInput);

  // ইনপুট ভ্যালিডেশন
  if (isNaN(marks) || marks < 0 || marks > 100) {
    alert("Please enter a valid number between 0 and 100");
    return;
  }

  let grade = "";
  let message = "";
  let isPass = true;

  // গ্রেড লজিক
  if (marks >= 80) {
    grade = "A+";
    message = "Excellent! Keep it up.";
  } else if (marks >= 70) {
    grade = "A";
    message = "Very Good result.";
  } else if (marks >= 60) {
    grade = "A-";
    message = "Good, but you can do better.";
  } else if (marks >= 50) {
    grade = "B";
    message = "Average result. Need more focus.";
  } else if (marks >= 40) {
    grade = "C";
    message = "Passed, but work harder.";
  } else if (marks >= 33) {
    grade = "D";
    message = "Poor result. Take it seriously.";
  } else {
    grade = "F";
    message = "Sorry, you have failed.";
    isPass = false;
  }

  // আউটপুট দেখানো
  gradeElement.innerText = "Grade: " + grade;
  messageElement.innerText = message;
  resultDiv.style.display = "block";

  // কালার চেঞ্জ করা
  if (isPass) {
    resultDiv.className = "pass";
  } else {
    resultDiv.className = "fail";
  }
}
