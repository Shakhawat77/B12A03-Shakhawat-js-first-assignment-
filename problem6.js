/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here

var total = startingSalary;

for (var i = 1; i <= experience; i++) {
    total += total * 0.05
}
console.log(total.toFixed(2));