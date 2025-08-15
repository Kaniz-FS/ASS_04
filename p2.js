// Problem-02 : Clean & Capitalize Characters
function onlyCharacter(string) {
  // You have to write your code here
  //checking whether a input is string or not
  if (typeof string === "string") {
    let character = string.split(" ").join("").toUpperCase(); //removing space, joining only char, capitalizing char
    return character;
  } else return "Invalid"; //if input is not string
}
// onlyCharacter("  h e llo wor   ld");
// const output = onlyCharacter("  h e llo wor   ld");
// console.log(output);
