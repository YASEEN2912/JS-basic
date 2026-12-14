//check wheter if a number is a perfect number or not.
//a perfect number is a number whose sun of proper divisors equals the original number

let num=6
let n=0

for(let a=1;a<=num-1;a++){
    if(num%a==0){
        n+=a
    }
}
console.log(n);
if(num==n){
    console.log(num,"is a perfect number");
}
else{
    console.log(num,"is not a perfect numebr");
}