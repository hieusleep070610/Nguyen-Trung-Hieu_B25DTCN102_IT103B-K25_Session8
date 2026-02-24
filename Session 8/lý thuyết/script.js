const sum = (a,b) => {
    return a + b 
};
//Ham nhan ham khac lam tham so
console.log(`sum =`, sum(10,20));
 function greet(name) {
    return `Hello ${name}`;
 }

 function process(callback) {
    const name = "RE"
    console.log(callback(name));
 }

 process(greet); //Hello RE
//Ham tra ve mot ham khac
 function multiplyBy(x) {
    return function (y){
        return x * y;
    };
 }
 const double = multiplyBy(2);

 console.log(double(5)); // 10

 //callback
 function sayHello(name) {
    console.log("Hello" + name);
 }
 function processUser(callback) {
    //callback <=> RE
        const name = "RE";
    callback(name); //sayHello(name)
 }

 processUser(sayHello);