let obj = {
  //overriding toString() by default returns '[object Object]'
  toString() {
    return "98";
  },

  // overriding valueOf() by default returns same object
  valueOf() {
    return 10;
  },
};

let obj1 = { x: 7 };
//hint not given so it takes by default- number so valueOf and then toString; valueOf returns same object so its still non-primitive we call toString() it returns '[object Object]' as its primitive so it returns
console.log(100 - obj1); // 100 - ToNumber('[object Object]') -> 100 - NaN  -> NaN.

let obj2 = {
  x: 7,
  valueOf() {
    return 70;
  },
};
console.log(100 - obj2);

let obj3 = {
  x: 7,
  valueOf() {
    return "70";
  },
};
console.log(100 - obj3);

let obj4 = {
  x: 7,
  toString() {
    return {};
  },
};
// valueOf() returns same object now toString() also returning object so it will throw error
console.log(100 - obj4);
