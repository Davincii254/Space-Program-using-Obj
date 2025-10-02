const nairobi_bars_association = {
    // Propeties (data)
    name: "Zabe",
    location: "Nairobi CBD",
    isOpen: false,
    capacity: 20,

    // Methods (functionlity)
    toggleOpenStatus: function () {
        if (this.isOpen) {
            console.log(this.name + " is now open");
            this.isOpen = false;
        } else {
            console.log(this.name + " is now closed!");
            this.isOpen = true;
        }
    }
}

console.log(nairobi_bars_association)

// accessing properties
console.log("Shop Name" + nairobi_bars_association.name);
console.log("LOcation " + nairobi_bars_association.location);

console.log("capicity before renovation was", + nairobi_bars_association.capacity);
nairobi_bars_association.capacity = 30;
console.log("capicity after renovation is", + nairobi_bars_association.capacity);




console.log("current status of the bar is", nairobi_bars_association.isOpen);
nairobi_bars_association.toggleOpenStatus(); 
console.log("Status after toggle:" +  nairobi_bars_association.isOpen)
