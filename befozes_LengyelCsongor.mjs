import fs from "fs"

const file = fs.readFileSync("./uvegek.txt",{encoding: "utf-8"})
const tomb = file.split(",")
const arr = tomb.map(e => +e)


console.log(`2.feladat \nMari néni lekvárja (dl):`)

var L = 201

while(L > 200 || L <= 0){

console.log(`${L}`)
if(L >= 200){
    console.log("max 200, min 1")
}
else if(L < 1){
    console.log("max 200, min 1")
}
L = 35
}

let max = arr[0]
let index = 0

for(let i = 1; i<arr.length; i++){
    if(max < arr[i]){
        max = arr[i]
        index = i
    }
}

console.log(`3.feladat\nA legnagyobb üveg: ${max} dl és ${index+1}. a sorban.`)

for(let i = 0; i<arr.length; i++){
    L = L - arr[i]
}
if(L <= 0){
    console.log("4. feladat\nElegendő üveg volt")
}
else{
    console.log("4.feladat \nMaradt lekvár")
}
