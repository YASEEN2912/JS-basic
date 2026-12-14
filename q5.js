//accept a number and find
//total number of digits
//sum of all digits
//product of all digits


let a=12345
let sum=0
let product=1
let count=0

while(a>0){
    lastDigit=a%10
    sum+=lastDigit
    product*=lastDigit
    a=Math.floor(a/10)
    count++
}
console.log("total no of digits=",count);
console.log("sum=",sum);
console.log("Product=",product);
