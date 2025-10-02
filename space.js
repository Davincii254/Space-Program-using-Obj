// Bussines Logic for the starship (The data object)

function Startship(designation, model, fuelLevel){
    this.designation =designation;
    this.model = model;
    this.fuelLevel = fuelLevel;
    this.bayId = null;
}

Startship.prototype.getRegistryName = function() {
    return `The ${this.model} Class vesel, ${this.designation}`;
};

// Businsess logic for spacecraft manager 
function SpacePortManager() {
    // Store the starship objects, indexed wih their unique bayId
    this.ships = {};
    // This is the counter that will be assigning unique bay IDs
    this.currentBayId = 0; 

    // Assign a unique id (parking space) to a new ship
    SpacePortManager.prototype.assignBayId = function() {
        this.currentBayId += 1;
        return this.currentBayId;
    }

    // Add a new starship object in our manifest
    SpacePortManager.prototype.addShip = function(ship) {
        // Assign this ship a unique ID(bay number)
        ship.bayId = this.assignBayId();
        // Store the ship object into our manifest (object)
        this.ships[ship.bayId] = ship;
        console.log(`[SYSTEM] ${ship.model} DOCKED SUCCESFULLY IN BAY ${ship.bayId}`);
    }

    // Retriving a new ship by its ID
    SpacePortManager.prototype.findShip = function(id) {
        if (this.ships[id] !== undefined) {
            return this.ships[id];
        }
        return false;
    };

    // Delete a starship from our manifest based on its ID
    SpacePortManager.prototype.deleteShip = function(id) {
        if (this.ships[id] === undefined) {
            console.log(`[ALERT!!] bay ${id} is already empty or does not exist`)
            return false;
        }
        // DELETE the property from our object
        delete this.ships[id];
        console.log(`[ALERT!!] ship from bay of ${id} has departed.`);
        return true;
    };
}

// Excecute our program
const nairobiTerminus = new SpacePortManager();

// CReate soe starships
const shipA = new Startship("Mars", "Starship 8", 85);
const shipB = new Startship("Jupiter", "BHF73", 120);
const shipC = new Startship("Neptune", "BGKID", 300);

// Dock the ships
nairobiTerminus.addShip(shipA);
nairobiTerminus.addShip(shipB);
nairobiTerminus.addShip(shipC);

console.log(nairobiTerminus);