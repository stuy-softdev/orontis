// Team NameTeam :: Leon Wong, Ivan Zheng
// SoftDev pd10
// Getting more comfortable with the dev console and the DOM
// Fall 2026
// --------------------------------------------------
//send diagnostic output to console
//(Ctrl-Shift-K in Firefox to reveal console)
console.log("AYO");

let i = "hello";
let j = 20;
/*
Q: differences in using let/var/const?
- Let allows reassignment
- Const does not allow reassignment
- Var is archaic (shouldn't be used?)

--------------------------------------------------*/



//assign an anonymous fxn to a var
const f = (x) =>
{
    let j=30;
    return j+x;
};
/* 
Q: How did you call this in console? 
   What happened? Did you predict it?
   What did other Devoen notice?

f(5) returns 35, since j is set to 30.

--------------------------------------------------*/


//instantiate an object
const o = { 'name' : 'Thluffy',
          age : 1024,
          items : [10, 20, 30, 40],
          morestuff : {a : 1, b : 'ayo'},
          func : (x) => {
              return x+30;
          }
        };
/*
Q: Can you see this in console? Can you extract Thluffy's parts?

Typing o displays the object:
- o.name returns Tluffy
- o.age returns 1024
- o.items returns [10, 20, 30, 40]
- o.morestuff returns {a: 1, b: 'ayo'}
- o.func(5) returns 35

--------------------------------------------------*/


//create a new node in the tree
const addItem = (text) =>
{
    let list = document.getElementById("thelist");
    let newitem = document.createElement("li");
    newitem.innerHTML = text;
    list.appendChild(newitem);
};
/*
PREDICTIONS before running this:
addItem("Gregory") will add Gregory to the list.

OBSERVATIONS (& reconciliations):
A new list item that says Gregory is added to the end of the list

--------------------------------------------------*/


//prune a node from the tree
const removeItem = (n) =>
{
    let listitems = document.getElementsByTagName('li');
    listitems[n].remove();
};
/*
Q: Any surprises?
removeItem(0) will remove the first item in the list
- Items shift positions after removal

--------------------------------------------------*/


//color selected elements red
const red = () =>
{
    let items = document.getElementsByTagName("li");
    for(let i = 0; i < items.length; i++) {
	items[i].classList.add('red');
    }
};
/*
Q: Prediction? 
- All list items will become red

   Observation? Reconciliation?
   - All list items become red. 

--------------------------------------------------*/


//color a collection in alternating colors
const stripe = () =>
{
    let items = document.getElementsByTagName("li");
    for(let i = 0; i < items.length; i++) {
	if (i%2==0) {
	    items[i].classList.add('red');
	} else {
	    items[i].classList.add('blue');
	}
    }
};
/*
Q: Any surprises?
- Function does not remove previous color classes 
   Can you parameterize to allow for skipping more than 1 row at a time?
   - Replace i%2 with i%N, where N is the number of rows to skip

--------------------------------------------------*/


// insert your implementations here for...
// FIB
const fib = (n) => {
    if (n <= 1) {
        return n;
    }
    return fib(n - 1) + fib(n - 2);
};

// FAC
const fact = (n) => {
    if (n <= 1) {
        return 1;
    }
    return n * fact(n - 1);
};

// GCD
const gcd = (a, b) => {
    if (b == 0) {
        return a;
    }
    return gcd(b, a % b); // EUCLIDEAN ALGORITHM!!
};



// Now that you have dealt with one form of fn declaration, 
// you are encouraged to test drive the "arrow function syntax" as shown below.
// Note anything notable as you pass over your code and replace the old version with the new...
const myFxn = (param1, param2) => {
    // body
    return retVal;
};
/*
- Arrow functions use => instead of the function keyword.
- Parentheses are optional for functions with one parameter, but functions with no parameters still need parentheses.
*/