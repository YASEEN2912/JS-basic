//w.a.p to check if a number is prime or not
let num = 15
let n = 1
let count = 0
while(n<=num){
    if(num%n==0){
        count++
    }
    n++
}
if(count==2){
    console.log(num,"is Prime Number");
}else{
    console.log(num,"is Not Prime Number");
}