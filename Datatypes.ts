
// 1. primitive datatypes---string,number, boolean, null, undefined

//variablekeyword variablename : datatype= value

let str: String= "prathibha";
var num: Number=234;
let bool: Boolean=true;
let n: null=null;
let un: undefined=undefined;

console.log("String"+ " "+str);
console.log("Number"+ " "+num);
console.log("Boolean"+ " "+bool);
console.log("null"+ " "+n);
console.log("undefined"+ " "+un);

// 2. Non-primitive datatypes---Array,tuple

let arr: Number[] = [3,0,9,7,5];

let kk: String[] = ['sdfg','hjjj','kjm'];

// tuple-->syntax--> variablekeyword referencevariable : [datatype1,DT2]=['value','value'];

let tup:[String,Number]=['pra',123];

console.log(tup);

console.log(arr);
console.log(kk);

// 3. Special Datatype--any

// Variablekeyword referencevariable: any=value;

let Aa: any = 154;
console.log(Aa);