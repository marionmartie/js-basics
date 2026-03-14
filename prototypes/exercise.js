let head = {
  glasses: 1
};

let table = {
  pen: 3,
  __proto__: head,
};

let bed = {
  sheet: 1,
  pillow: 2,
  __proto__: table,
};

let pockets = {
  money: 2000,
  __proto__: bed,
};

console.log(pockets.pen); // 3
console.log(bed.glasses); // 1
console.log(table.money); // undefined


// Use __proto__ to assign prototypes in a way that any 
// property lookup will follow the path: pockets → bed → table → head. 
// For instance, pockets.pen should be 3 (found in table), 
// and bed.glasses should be 1 (found in head).
