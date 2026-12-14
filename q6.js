//from 5 numbers from the use and find the second-largest number
let a=10
let b=20
let c=30
let d=40
let e=50

if(a>b && a>c && a>d && a>e){
    if(b>c && b>d && b>e){
        console.log(b,"is second largest");
    }else if(c>d && c>e){
        console.log(c,"is second largest");
    }else if(d>e){
        console.log(d,"is second largest");
    }else{
        console.log(e,"is second largest");
    }
}else if(b>a && b>c && b>d && b>e){
    if(a>c && a>d && a>e){
        console.log(a,"is second largest");
    }else if(c>d && c>e){
        console.log(c,"is second largest");
    }else if(d>e){
        console.log(d,"is second largest");
    }else{
        console.log(e,"is second largest");
    }
}else if(c>a && c>b && c>d && c>e){
    if(a>b && a>d && a>e){
        console.log(a,"is second largest");
    }else if(b>d && b>e){
        console.log(b,"is second largest");
    }else if(d>e){
        console.log(d,"is second largest");
    }else{
        console.log(e,"is second largest");
    }
}else if(d>a && d>b && d>c && d>e){
    if(a>b && a>c && a>e){
        console.log(a,"is second largest");
    }else if(b>c && b>e){
        console.log(b,"is second largest");
    }else if(c>e){
        console.log(c,"is second largest");
    }else{
        console.log(e,"is second largest");
    }
}else{
    if(a>b && a>c && a>d){
        console.log(a,"is second largest");
    }else if(b>c && b>d){
        console.log(b,"is second largest");
    }else if(c>d){
        console.log(c,"is second largest");
    }else{
        console.log(d,"is second largest");
    }
}