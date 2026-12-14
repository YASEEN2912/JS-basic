// H     H
// H     H
// H H H H
// H     H
// H     H
for(let row=1;row<=5;row++){
    let str=""
    for(let col=1;col<=4;col++){
        if(row==3 || col==1 || col==4){
            str+="H"
        }else{
            str+=" "
        }
    }console.log(str);
}