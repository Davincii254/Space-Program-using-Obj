// --- Business Logic for Catalogue Manager (The Collection) ---
/**
 * @class CatalogueManager
 * Manages the collection of Book objects in the library or store.
 */
function CatalogueManager() {
  // Stores Book objects, indexed by their unique catalogId.
  this.books = {};
  // The counter for assigning unique catalog IDs (SKUs).
  this.currentId = 1000; // Starting catalog IDs higher for clarity
}

/**
 * Assigns a unique catalog ID (SKU) to a new book.
 * @returns {number} The new unique ID.
 */
CatalogueManager.prototype.assignId = function() {
  this.currentId += 1;
  return this.currentId;
};

/**
 * Adds a new Book object to the catalogue manifest.
 * It assigns a unique ID before storing it.
 * @param {Book} book - The Book object to add.
 */
CatalogueManager.prototype.addBook = function(book) {
  // 1. Assign the book a unique ID
  book.catalogId = this.assignId();
  // 2. Store the book in the manifest object
  this.books[book.catalogId] = book;
  console.log(`[CATALOGUE] "${book.title}" added with ID ${book.catalogId}.`);
};

/**
 * Retrieves a Book object based on its catalog ID.
 * @param {number} id - The unique catalog ID of the book.
 * @returns {Book|false} The book object if found, otherwise false.
 */
CatalogueManager.prototype.findBook = function(id) {
  if (this.books[id] !== undefined) {
    return this.books[id];
  }
  return false;
};

/**
 * Deletes a Book object from the catalogue based on its catalog ID.
 * @param {number} id - The unique catalog ID of the book to delete.
 * @returns {boolean} True if the book was successfully deleted, otherwise false.
 */
CatalogueManager.prototype.deleteBook = function(id) {
  if (this.books[id] === undefined) {
    console.warn(`[ALERT] Catalog ID ${id} not found in manifest.`);
    return false;
  }
  // Delete the property from the books object
  delete this.books[id];
  console.log(`[CATALOGUE] Book with ID ${id} removed from inventory.`);
  return true;
};

// --- Business Logic for Book (The Data Object) ---
/**
 * @class Book
 * Represents a single title with its core properties.
 * @param {string} title - The title of the book.
 * @param {string} author - The primary author.
 * @param {string} genre - The genre (e.g., Sci-Fi, Mystery).
 * @param {boolean} isAvailable - Whether the book is currently in stock.
 */
function Book(title, author, genre, isAvailable = true) {
  this.title = title;
  this.author = author;
  this.genre = genre;
  this.isAvailable = isAvailable;
  this.catalogId = null; // Will be assigned by CatalogueManager
}

/**
 * Returns the full display title and author for public view.
 * @returns {string} The formatted book listing.
 */
Book.prototype.getDisplayTitle = function() {
  return `"${this.title}" by ${this.author}`;
};

// --- Execution Example ---

// 1. Initialize the Catalogue
const libraryCatalogue = new CatalogueManager();

console.log("--- Initializing Library Catalogue ---");

// 2. Create some Book objects
const bookA = new Book("Dune", "Frank Herbert", "Sci-Fi", true);
const bookB = new Book("The Martian", "Andy Weir", "Sci-Fi", true);
const bookC = new Book("Pride and Prejudice", "Jane Austen", "Classic", false);

// 3. Add the books to the catalogue (using the addBook method, which assigns the ID)
libraryCatalogue.addBook(bookA); // ID 1001
libraryCatalogue.addBook(bookB); // ID 1002
libraryCatalogue.addBook(bookC); // ID 1003

console.log("\n--- Inventory Review ---");

// 4. Find and inspect a specific book (using the findBook method)
const sciFiBook = libraryCatalogue.findBook(1002);
if (sciFiBook) {
  console.log(`Found ID ${sciFiBook.catalogId}: ${sciFiBook.getDisplayTitle()}`);
  if (sciFiBook.isAvailable) {
    console.log("[STATUS] Available for loan.");
    // Update the status of the book
    sciFiBook.isAvailable = false;
    console.log(`[UPDATE] Status changed to UNAVAILABLE (Checked out by user).`);
  }
}

// 5. Delete a book from the inventory (using the deleteBook method)
console.log("\n--- Inventory Management ---");
libraryCatalogue.deleteBook(1001); // "Dune" removed

// 6. Attempt to find the removed book
const removedBook = libraryCatalogue.findBook(1001);
if (!removedBook) {
    console.log("[STATUS] Cannot locate ID 1001. Inventory is up to date.");
}

// 7. Show the final catalogue (The 'books' collection)
console.log("\n--- FINAL CATALOGUE (Remaining Books) ---");
console.log(libraryCatalogue.books);
