// 1
// 2 2
// 3 3 3
// 4 4 4 4

let n = 4;

for(let i =1;i<=n;i++){
    let pattern = "";
    for(let j =1;j<=i;j++){
        pattern += i + " ";
    }
    console.log(pattern);
}

// O(n2)
// O(n)