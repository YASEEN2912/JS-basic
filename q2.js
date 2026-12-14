//w.a.p to print all amstrong numbers btw 1 and 1000

for(let a=1;a<=1000;a++){
    let temp=a
    let sum=0
    while(temp>0){
        let lastDigit=temp%10
        sum+=lastDigit**3
        temp=Math.floor(temp/10)
    }
    if(sum==a){
        console.log(a);
    }
}