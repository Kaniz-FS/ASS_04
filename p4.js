// Problem-04: Same Same But Different
function isSame(arr1, arr2) {
  // You have to write your code here
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    //checking whether input is array or not
    return "Invalid";
  } else if (arr1.length !== arr2.length) {
    //array length checking
    return false;
  }
  for (
    let i = 0;
    i < arr1.length;
    i++ //for checking index
  ) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
}

isSame([1, "4", 4], [1, 4, 4]);

const output = isSame([1, "4", 4], [1, 4, 4]);
console.log(output);
