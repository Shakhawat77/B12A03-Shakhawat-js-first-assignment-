/** Problem -03 ( Medicine Planner ) */
var lastDay = 6;
//write your code here

for (var num = 1; num <= lastDay; num++)
    if (num % 3 === 0) {
        console.log(num + ' - medicine');
    }
    else {
        console.log(num + ' - rest');
    }