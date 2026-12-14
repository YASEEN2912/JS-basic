//15 14 13 12
//11 10 9
//8  7  
//6
count=15

for(let row=1;row<=4;row++){
    let str=""
    for(let col=4;col>=row;col--){
        str+=count+" "
        count--
    }console.log(str);
}