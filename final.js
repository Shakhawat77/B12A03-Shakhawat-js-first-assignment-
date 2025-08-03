/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
console.log(area / 2);




/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if (money >= 25000) {
    console.log('Laptop')
}
else if (money >= 10000) {
    console.log('Cycle')
}
else {
    console.log('Chocolate')
}




/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
//write your code here
for (var num = 1; num <= lastDay; num++)
    if (num % 3 === 0) {
        console.log(num + ' - medicine');
    }
    else {
        console.log(num + ' - rest');
    }




/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";
//write your code here
if (fileName.includes('#') || fileName.includes('.docx') || fileName.includes('.pdf')) {
    console.log("Store");
}
else {
    console.log("Delete");
}





/** Problem 05 - ( PH Email Generator )  */
var student = { name: "jhankar", roll: 1014, department: "cse" };
//write your code here
console.log(student.name + student.roll + '.' + student.department + '@ph.ac.bd');





/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
var total = startingSalary;
for (var i = 1; i <= experience; i++) {
    total += total * 0.05
}
console.log(total.toFixed(2));
