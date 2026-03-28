let users = [
  {name: "Ali", age: 17},
  {name: "Vali", age: 20},
  {name: "Sardor", age: 25},
  {name: "Aziza", age: 16}
];

let arr = [];

users.forEach(function(user) {
  if (user.age >= 18) {
    arr.push(user.name);
  }
});

alert(arr);