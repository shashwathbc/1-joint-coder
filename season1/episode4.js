// 1
// 2 2
// 3 3 3
// 4 4 4 4


for(let i =0;i<4;i++){
    let pattern = "";
    for(let j=0;j<i+1;j++){
        pattern = pattern + (i+1) + " ";
    }
    console.log(pattern);
}