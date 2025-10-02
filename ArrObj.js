const conect_coffee = {
    name: "Connect Coffee",
    location: "Nairobi",
    dailySpecials: [
        {id: 1, name: "Mocha", price: 400, day: "Monday"},
        {id: 2, name: "Cappucino", price: 550, day: "Tuesday"},
        {id: 3, name: "lattee", price: 500, day: "Wednesday"},
        {id: 4, name: "African ", price: 600, day: "Thursday"},
        {id: 5, name: "Milk", price: 200, day: "Friday"},

    ]
};

// Access a specific object in the array
console.log(`The special for Tuesday is ${conect_coffee.dailySpecials[1].name}`);

// Using a loop to extract the daily specials
conect_coffee.dailySpecials.forEach(special => {
    console.log(`${special.day}: ${special.name}  for Ksh ${special.price}.`)
})

// Get a list of all the special names
const specialNames = conect_coffee.dailySpecials.map(special => special.name);
console.log(specialNames)

// Find all specials with the price of 500 and below 
const budgetSpecials = conect_coffee.dailySpecials.filter(special => special.price < 500);
console.log(budgetSpecials);

// Find the special being offered on tuesdays
const tuesdayOffer = conect_coffee.dailySpecials.find(special => special.day === "Tuesday");
console.log(tuesdayOffer);