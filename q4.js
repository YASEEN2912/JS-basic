//check if a number is palindrome

let num=12321
let temp=num
let str=""

while(temp>0){
    lastDigit=temp%10
    str+=lastDigit
    temp=Math.floor(temp/10)
}
console.log(str);
if(num==str){
    console.log(str,"is palindrome");
}
else{
    console.log(str,"is not a palindrome");
}