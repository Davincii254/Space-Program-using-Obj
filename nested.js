const artcaffe = {
    name: "Artcaffe",
    location: "Ngong Rd",
    menu:  {
        coffe: {
            name: "Capuccino",
            price: 500,
            isHot: true
        }, 
        pastry: {
            name: "Chocolate croisant",
            price: 200,
            topping: "More chocolate"
        }
    }, 
    
};

console.log(`Todays food  is ${artcaffe.menu.pastry.name}.`)
console.log(`Todays topings is ${artcaffe.menu.pastry.topping}.`)
console.log()