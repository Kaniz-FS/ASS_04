// Problem-05: Exam Result Report Generator
function resultReport(marks) {
  // You have to write your code here
  if (!Array.isArray(marks)) {
    //checking whether it is or not
    return "Invalid";
  }
  if (marks.length === 0) {
    //if there is 0 index
    return { finalScore: 0, pass: 0, fail: 0 };
  }
  let sum = 0;
  let pass = 0;
  let fail = 0;
  for (let mark of marks) {
    sum += mark;

    if (mark >= 40) {
      pass++;
    } else {
      fail++;
    }
  }
  let avg = Math.round(sum / marks.length);

  return {
    finalScore: avg,
    pass: pass,
    fail: fail,
  };
}

resultReport([99, 87, 67, 12, 87]);
console.log(resultReport([99, 87, 67, 12, 87]));
