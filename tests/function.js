// call back function example
function  login(a,b) {
a();
b();
}
    function page1() {
        console.log("after login Page1 function called");
    }
        function page2() {
            console.log("after login Page2 function called");

        }
login(page1,page2);

// Arrow function example

const text =() => "Hello team i am an arrow function";
console.log(text());

const multiple = (x,y) => console.log(x*y);
multiple(10,20);

const add=(x,y) => {
    return console.log(x+y)
}
add(10,20);
