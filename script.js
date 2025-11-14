Array.prototype.myMap=function(cb,thisArg){   // polyfill for map
    if(this==null){
        throw new TypeError('this is null or not defined');
    }
    if(typeof cb!=='function'){
        throw new TypeError(cb+' is not a function');
    }
    const res=[];
    for(let i=0;i<this.length;i++){
        res.push(cb.call(thisArg,this[i],i,this));

    }

    return res;



}
const numbers = [1, 2, 3, 4];
 const double=numbers.myMap(function(num) {
    return num * 2;
});
console.log(double); // Output: [2, 4, 6, 8]


Array.prototype.myFilter=function(cb,thisArg){   // polyfill for filter
    if(this==null){
        throw new TypeError('this is null or not defined');
    }
    if(typeof cb!=='function'){
        throw new TypeError(cb+' is not a function');
    }
    const res=[];
    for(let i=0;i<this.length;i++){
        if(cb.call(thisArg,this[i],i,this)){
            res.push(this[i]);
        }

    }

    return res; 

}
const nums = [1, 2, 3, 4, 5, 6];
const evenNumbers = nums.myFilter(function(num) {
  return num % 2 === 0;
});
console.log(evenNumbers); // Output: [2, 4, 6]

Array.prototype.myReduce=function(cb,initialValue){   // polyfill for reduce
    if(this==null){
        throw new TypeError('this is null or not defined');
    }
    if(typeof cb!=='function'){
        throw new TypeError(cb+' is not a function');
    }
    const hasInitialValue=initialValue!==undefined;
    let accumulator=hasInitialValue?initialValue:this[0];
    const startIndex=hasInitialValue?0:1;

    for(let i=startIndex;i<this.length;i++){
        accumulator=cb(accumulator,this[i],i,this);
    }

    return accumulator;

}
const arr = [1, 2, 3, 4];
const sum = arr.myReduce(function(accumulator, currentValue) {
  return accumulator + currentValue;
}, 0);
console.log(sum); // Output: 10

Array.prototype.myForEach=function(cb,thisArg){   // polyfill for forEach
    if(this==null){
        throw new TypeError('this is null or not defined');
    }
    if(typeof cb!=='function'){
        throw new TypeError(cb+' is not a function');
    }
    
    for(let i=0;i<this.length;i++){
        cb.call(thisArg,this[i],i,this);
    }

}
const array = ['a', 'b', 'c'];
array.myForEach(function(element, index) {
  console.log('Element at index ' + index + ': ' + element);
});
// Output:
// Element at index 0: a
// Element at index 1: b
// Element at index 2: c

// polyfill for call
Function.prototype.myCall=function(thisArg,...args){
    if(typeof this!=='function'){
        throw new TypeError(this+' is not a function');
    }
    thisArg=thisArg||globalThis;
    const fnSymbol=Symbol();
    thisArg[fnSymbol]=this;
    const result=thisArg[fnSymbol](...args);
    delete thisArg[fnSymbol];
    return result;

}
function greet(greeting, punctuation) {
    return greeting + ', ' + this.name + punctuation;
}
const person = { name: 'Alice' };
const message = greet.myCall(person, 'Hello', '!');
console.log(message); // Output: "Hello, Alice!"

// polyfill for apply
Function.prototype.myApply=function(thisArg,argsArray){
    if(typeof this!=='function'){
        throw new TypeError(this+' is not a function');
    }
    thisArg=thisArg||globalThis;
    const fnSymbol=Symbol();
    thisArg[fnSymbol]=this;
    let result;
    if(Array.isArray(argsArray)){
        result=thisArg[fnSymbol](...argsArray);
    }else{
        result=thisArg[fnSymbol]();
    }
    delete thisArg[fnSymbol];
    return result;

}
function introduce(age, city) {
    return 'My name is ' + this.name + ', I am ' + age + ' years old and I live in ' + city + '.';
}
const individual = { name: 'Bob' };
const introMessage = introduce.myApply(individual, [30, 'New York']);
console.log(introMessage); // Output: "My name is Bob, I am 30 years old and I live in New York."   


// polyfill for bind
Function.prototype.myBind=function(thisArg,...args){
    if(typeof this!=='function'){
        throw new TypeError(this+' is not a function');
    }
    const fn=this;
    return function(...innerArgs){
        return fn.apply(thisArg,args.concat(innerArgs));
    }

}
function multiply(a, b) {
    return a * b;
}
const doubleFn = multiply.myBind(null, 2);
const resultMultiply = doubleFn(5);
console.log(resultMultiply); // Output: 10


// polyfill for setTimeout
function mySetTimeout(callback, delay, ...args){
    const start=Date.now();
    function loop(){
        const current=Date.now();
        if(current-start>=delay){
            callback(...args);
        }else{
            requestAnimationFrame(loop);
        }
    }
    requestAnimationFrame(loop);
}
mySetTimeout(function(message){
    console.log(message);
},2000,'Hello after 2 seconds!'); // Output after 2 seconds: Hello after 2 seconds!

