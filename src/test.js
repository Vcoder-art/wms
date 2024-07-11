const data = [
  { name: "raj", age: 20 },
  { name: "rajaa", age: 20 },
  { name: "ajay", age: 141 },
  { name: "aj", age: 161 },
  { name: "ajayre", age: 116 },
  { name: "ajayqqq", age: 11 },
  { name: "raja", age: 20 },
];

function test() {
  const alreadyvisit = new Set();
  const tempMap = new Map();

  data.forEach((el, i) => {
    if (alreadyvisit.has(el.age)) {
      const obj = tempMap.get(el.age);
      obj.names.push(el);
    } else {
      alreadyvisit.add(el.age);
      tempMap.set(el.age, { age: el.age, names: [el] });
    }
  });

  

  return Array.from(tempMap, ([key,value]) => {
    return value    
  });
}


console.log(test())



