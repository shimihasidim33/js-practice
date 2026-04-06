const person = {
  name: "שמעון",
  age: 30,
  sayHello: function() {
    console.log(`שלום אני ${person.name}`);
  },
  getAge: function() {
    console.log(`הגיל שלי הוא ${person.age}`);
  }
};

person.sayHello();
person.getAge();
