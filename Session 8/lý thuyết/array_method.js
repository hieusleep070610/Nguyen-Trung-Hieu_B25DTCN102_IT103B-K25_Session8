const number = [1,2,3,4,5,6,7,8,9,10];

for (let i = 0; i <number.length; i++){
    if (number[i] == 9){
        break;
    }
    console.log(number[i]);
}

//su dung for each
number.forEach((number,index,array) => {
    console.log(number,index,array)
});
//Loc cac phan tu trong mang number co gia tri chan, 
// tra ve mang chua cac phan tu chan
for (let i = 0; i <number.length; i++){
    if(number[i] % 2 === 0){
        newArray.push(number[i]);
    }
}
console.log(`Danh sach cac phan tu chan:`,newArray);
//su dung filter: su dung de duyet qua cac phan tu cua mang xu ly logic theo dieu kien va tra ve 1 mang moi 
//co cac phan tu thoa man dieu kien

let newNumber = number.filter((element) => {
    element % 2 !== 0
});
console.log(`newNumber:`,newNumber);
//Bien doi mang number thanh 1 mang co format:
let convertNumber = [];
for (let i = 0; i <number.length; i++){
    convertNumber.push(`So thu tu ${number[i]}`);
}

console.log(`convertNumber`, convertNumber);
//Duoc su dung de duyet qua cac phan tu cua mang: Tra ve 1 mang moi co so luong phan tu = voi so luong phan tu cua mang cu
// da duoc dinh dang va chinh sua
//Su dung map();
let mapNumber = number.map((element) => {
    return `So thu tu ${element};`
});
console.log(mapNumber);
//every
const score = [8,10,8,9,10];
const checkResult = (score) => {
    for (let i = 0; i <score.length; i++){
        if(score[i] < 8){
            return false;
        }
    }
    return true;
};
console.log(checkResult(score));

//duyet qua cac phan tu cua mang: kiem tra dieu kien
//Neu chi can 1 phan tu sai thi tra ve false, tat ca deu tra ve true)

let resultCheck = score.every((element) => element >= 8);
    console.log(resultCheck); 
//some
//duyet qua cac phan tu cua mang: kiem tra dieu kien
//Neu chi can 1 phan tu sai thi tra ve true, tat ca deu tra ve false)
score.some((element) => element < 8);



//reduce
let total = 0;
for (let i = 0; i <number.length; i++){
    total += number[i];
}

// 0 + 1 =1 
// 1 + 2 = 3
//Cong thuc : result = gia tri truoc + gia tri sau
console.log(`Total:`, total);


let newTotal = number.reduce((previousValue, currentValue)=> {
    return previousValue + currentValue;
});
console.log(newTotal);

