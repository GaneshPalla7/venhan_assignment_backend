// Book class with encapsulation
export class Book {
  private _title: string;
  private _author: string;
  private _isbn: string;
  private _genre: string;
  private _quantity: number;
  private _availableQuantity: number;

  constructor(title: string, author: string, isbn: string, genre: string, quantity: number) {
    this._title = title;
    this._author = author;
    this._isbn = isbn;
    this._genre = genre;
    this._quantity = quantity;
    this._availableQuantity = quantity;
  }

  // Getters
  get title(): string { return this._title; }
  get author(): string { return this._author; }
  get isbn(): string { return this._isbn; }
  get genre(): string { return this._genre; }
  get quantity(): number { return this._quantity; }
  get availableQuantity(): number { return this._availableQuantity; }

  // Setters
  set title(value: string) { this._title = value; }
  set author(value: string) { this._author = value; }
  set genre(value: string) { this._genre = value; }
  set quantity(value: number) { 
    const diff = value - this._quantity;
    this._quantity = value;
    this._availableQuantity += diff;
  }

  // Methods
  isAvailable(): boolean {
    return this._availableQuantity > 0;
  }

  borrowCopy(): boolean {
    if (this._availableQuantity > 0) {
      this._availableQuantity--;
      return true;
    }
    return false;
  }

  returnCopy(): void {
    if (this._availableQuantity < this._quantity) {
      this._availableQuantity++;
    }
  }

  toJSON() {
    return {
      title: this._title,
      author: this._author,
      isbn: this._isbn,
      genre: this._genre,
      quantity: this._quantity,
      availableQuantity: this._availableQuantity
    };
  }
}

// Borrower class
export class Borrower {
  private _name: string;
  private _contact: string;
  private _membershipId: string;
  private _borrowedBooks: string[] = []; // ISBNs of borrowed books

  constructor(name: string, contact: string, membershipId: string) {
    this._name = name;
    this._contact = contact;
    this._membershipId = membershipId;
  }

  // Getters
  get name(): string { return this._name; }
  get contact(): string { return this._contact; }
  get membershipId(): string { return this._membershipId; }
  get borrowedBooks(): string[] { return [...this._borrowedBooks]; }

  // Setters
  set name(value: string) { this._name = value; }
  set contact(value: string) { this._contact = value; }

  // Methods
  addBorrowedBook(isbn: string): void {
    if (!this._borrowedBooks.includes(isbn)) {
      this._borrowedBooks.push(isbn);
    }
  }

  removeBorrowedBook(isbn: string): void {
    this._borrowedBooks = this._borrowedBooks.filter(b => b !== isbn);
  }

  toJSON() {
    return {
      name: this._name,
      contact: this._contact,
      membershipId: this._membershipId,
      borrowedBooks: this._borrowedBooks
    };
  }
}

// BorrowRecord class
export class BorrowRecord {
  private _membershipId: string;
  private _isbn: string;
  private _borrowDate: Date;
  private _dueDate: Date;
  private _returnDate: Date | null = null;

  constructor(membershipId: string, isbn: string, borrowDate: Date = new Date()) {
    this._membershipId = membershipId;
    this._isbn = isbn;
    this._borrowDate = borrowDate;
    // Set due date to 14 days from borrow date
    this._dueDate = new Date(borrowDate);
    this._dueDate.setDate(this._dueDate.getDate() + 14);
  }

  // Getters
  get membershipId(): string { return this._membershipId; }
  get isbn(): string { return this._isbn; }
  get borrowDate(): Date { return this._borrowDate; }
  get dueDate(): Date { return this._dueDate; }
  get returnDate(): Date | null { return this._returnDate; }

  // Methods
  isOverdue(): boolean {
    if (this._returnDate) return false;
    return new Date() > this._dueDate;
  }

  returnBook(): void {
    this._returnDate = new Date();
  }

  getDaysUntilDue(): number {
    if (this._returnDate) return 0;
    const today = new Date();
    const diffTime = this._dueDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  toJSON() {
    return {
      membershipId: this._membershipId,
      isbn: this._isbn,
      borrowDate: this._borrowDate.toISOString(),
      dueDate: this._dueDate.toISOString(),
      returnDate: this._returnDate?.toISOString() || null,
      isOverdue: this.isOverdue(),
      daysUntilDue: this.getDaysUntilDue()
    };
  }
}

// Library class - manages all operations
export class Library {
  private books: Map<string, Book> = new Map(); // ISBN -> Book
  private borrowers: Map<string, Borrower> = new Map(); // MembershipId -> Borrower
  private borrowRecords: BorrowRecord[] = [];

  // Book Management
  addBook(title: string, author: string, isbn: string, genre: string, quantity: number): Book {
    if (this.books.has(isbn)) {
      throw new Error(`Book with ISBN ${isbn} already exists`);
    }
    const book = new Book(title, author, isbn, genre, quantity);
    this.books.set(isbn, book);
    return book;
  }

  updateBook(isbn: string, updates: Partial<{ title: string; author: string; genre: string; quantity: number }>): Book {
    const book = this.books.get(isbn);
    if (!book) {
      throw new Error(`Book with ISBN ${isbn} not found`);
    }
    
    if (updates.title !== undefined) book.title = updates.title;
    if (updates.author !== undefined) book.author = updates.author;
    if (updates.genre !== undefined) book.genre = updates.genre;
    if (updates.quantity !== undefined) book.quantity = updates.quantity;
    
    return book;
  }

  removeBook(isbn: string): boolean {
    const book = this.books.get(isbn);
    if (!book) return false;
    
    // Check if book is currently borrowed
    const activeBorrows = this.borrowRecords.filter(
      r => r.isbn === isbn && !r.returnDate
    );
    if (activeBorrows.length > 0) {
      throw new Error(`Cannot remove book. It has ${activeBorrows.length} active borrow(s)`);
    }
    
    return this.books.delete(isbn);
  }

  getBook(isbn: string): Book | undefined {
    return this.books.get(isbn);
  }

  getAllBooks(): Book[] {
    return Array.from(this.books.values());
  }

  // Borrower Management
  addBorrower(name: string, contact: string, membershipId: string): Borrower {
    if (this.borrowers.has(membershipId)) {
      throw new Error(`Borrower with membership ID ${membershipId} already exists`);
    }
    const borrower = new Borrower(name, contact, membershipId);
    this.borrowers.set(membershipId, borrower);
    return borrower;
  }

  updateBorrower(membershipId: string, updates: Partial<{ name: string; contact: string }>): Borrower {
    const borrower = this.borrowers.get(membershipId);
    if (!borrower) {
      throw new Error(`Borrower with membership ID ${membershipId} not found`);
    }
    
    if (updates.name !== undefined) borrower.name = updates.name;
    if (updates.contact !== undefined) borrower.contact = updates.contact;
    
    return borrower;
  }

  removeBorrower(membershipId: string): boolean {
    const borrower = this.borrowers.get(membershipId);
    if (!borrower) return false;
    
    // Check if borrower has active borrows
    const activeBorrows = this.borrowRecords.filter(
      r => r.membershipId === membershipId && !r.returnDate
    );
    if (activeBorrows.length > 0) {
      throw new Error(`Cannot remove borrower. They have ${activeBorrows.length} active borrow(s)`);
    }
    
    return this.borrowers.delete(membershipId);
  }

  getBorrower(membershipId: string): Borrower | undefined {
    return this.borrowers.get(membershipId);
  }

  getAllBorrowers(): Borrower[] {
    return Array.from(this.borrowers.values());
  }

  // Borrowing and Returning
  borrowBook(membershipId: string, isbn: string): BorrowRecord {
    const borrower = this.borrowers.get(membershipId);
    if (!borrower) {
      throw new Error(`Borrower with membership ID ${membershipId} not found`);
    }

    const book = this.books.get(isbn);
    if (!book) {
      throw new Error(`Book with ISBN ${isbn} not found`);
    }

    if (!book.isAvailable()) {
      throw new Error(`Book "${book.title}" is not available for borrowing`);
    }

    // Borrow the book
    book.borrowCopy();
    borrower.addBorrowedBook(isbn);
    
    const record = new BorrowRecord(membershipId, isbn);
    this.borrowRecords.push(record);
    
    return record;
  }

  returnBook(membershipId: string, isbn: string): BorrowRecord {
    const borrower = this.borrowers.get(membershipId);
    if (!borrower) {
      throw new Error(`Borrower with membership ID ${membershipId} not found`);
    }

    const book = this.books.get(isbn);
    if (!book) {
      throw new Error(`Book with ISBN ${isbn} not found`);
    }

    // Find the active borrow record
    const record = this.borrowRecords.find(
      r => r.membershipId === membershipId && r.isbn === isbn && !r.returnDate
    );
    
    if (!record) {
      throw new Error(`No active borrow record found for this book and borrower`);
    }

    // Return the book
    record.returnBook();
    book.returnCopy();
    borrower.removeBorrowedBook(isbn);
    
    return record;
  }

  // Search functionality
  searchBooks(query: string, searchBy: 'title' | 'author' | 'genre' | 'all' = 'all'): Book[] {
    const queryLower = query.toLowerCase();
    return Array.from(this.books.values()).filter(book => {
      if (searchBy === 'title' || searchBy === 'all') {
        if (book.title.toLowerCase().includes(queryLower)) return true;
      }
      if (searchBy === 'author' || searchBy === 'all') {
        if (book.author.toLowerCase().includes(queryLower)) return true;
      }
      if (searchBy === 'genre' || searchBy === 'all') {
        if (book.genre.toLowerCase().includes(queryLower)) return true;
      }
      return false;
    });
  }

  // Get all borrow records
  getAllBorrowRecords(): BorrowRecord[] {
    return [...this.borrowRecords];
  }

  getActiveBorrowRecords(): BorrowRecord[] {
    return this.borrowRecords.filter(r => !r.returnDate);
  }

  getOverdueBorrowRecords(): BorrowRecord[] {
    return this.borrowRecords.filter(r => r.isOverdue());
  }

  getBorrowerBorrowRecords(membershipId: string): BorrowRecord[] {
    return this.borrowRecords.filter(r => r.membershipId === membershipId);
  }
}
