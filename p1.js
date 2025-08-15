// Problem-01 : Train TT's Fine Calculator
function totalFine(fare) {
  // You have to write your code here

  //checking input is only positive
  if (fare > 0) {
    let charge = (fare * 20) / 100; //calculating 20% charge
    let fine = fare + charge + 30; //main calculation of fine
    return fine;
  } else return "Invalid";
}

// totalFine(200);
// const output = totalFine(200);
// console.log(output);
