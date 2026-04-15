const user = {
name: "Ali",
sayHello: function() {
console.log("Hello, I am " + this.name);
		}
	};

user.sayHello(); // Hello, I am Ali

const user = {
name: "Ali",
getName() {
return this.name;
}
};
const fn = user.getName;
console.log(fn()); // undefined (strict mode)

const user = {  
name: "Ali", 
greet: function () {   
console.log(this.name);
 }
};
user.greet(); // Ali

function test() {
console.log(this);
}
test();

const user = {  
name: "Ali",
  greet: () => {  
    console.log(this.name);  
    }};
    user.greet(); // undefined

function User(name) {  
this.name = name;
}
const u1 = new User("Ali");
console.log(u1.name);       // Ali



function greet() {
console.log(this.name);
}
const user = { name: "Ali" };
greet.call(user); // Ali

