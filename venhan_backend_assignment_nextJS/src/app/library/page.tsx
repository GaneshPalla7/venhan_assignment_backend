"use client"

import { useState, useMemo } from "react"
import { Library, Book, Borrower, BorrowRecord } from "@/lib/library-system"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BookOpen, Users, RefreshCw, Search, Plus, Pencil, Trash2, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function LibraryManagementPage() {
  // Initialize library with some sample data
  const [library] = useState(() => {
    const lib = new Library()
    
    // Add sample books
    try {
      lib.addBook("The Great Gatsby", "F. Scott Fitzgerald", "978-0-7432-7356-5", "Fiction", 3)
      lib.addBook("To Kill a Mockingbird", "Harper Lee", "978-0-06-112008-4", "Fiction", 2)
      lib.addBook("1984", "George Orwell", "978-0-452-28423-4", "Dystopian", 4)
      lib.addBook("Pride and Prejudice", "Jane Austen", "978-0-14-143951-8", "Romance", 2)
      lib.addBook("The Hobbit", "J.R.R. Tolkien", "978-0-547-92822-7", "Fantasy", 5)
      lib.addBook("Harry Potter and the Sorcerer's Stone", "J.K. Rowling", "978-0-439-70818-8", "Fantasy", 3)
      
      // Add sample borrowers
      lib.addBorrower("John Doe", "john.doe@email.com", "MEM001")
      lib.addBorrower("Jane Smith", "jane.smith@email.com", "MEM002")
      lib.addBorrower("Bob Johnson", "bob.johnson@email.com", "MEM003")
    } catch (e) {
      console.error("Error initializing library:", e)
    }
    
    return lib
  })

  const [refreshKey, setRefreshKey] = useState(0)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  const refresh = () => setRefreshKey(prev => prev + 1)

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text })
    setTimeout(() => setMessage(null), 5000)
  }

  // Book Management
  const [bookForm, setBookForm] = useState({
    title: "",
    author: "",
    isbn: "",
    genre: "",
    quantity: "1"
  })
  const [editingBook, setEditingBook] = useState<string | null>(null)
  const [bookDialogOpen, setBookDialogOpen] = useState(false)

  const handleAddBook = () => {
    try {
      library.addBook(
        bookForm.title,
        bookForm.author,
        bookForm.isbn,
        bookForm.genre,
        parseInt(bookForm.quantity)
      )
      setBookForm({ title: "", author: "", isbn: "", genre: "", quantity: "1" })
      setBookDialogOpen(false)
      refresh()
      showMessage('success', 'Book added successfully!')
    } catch (e) {
      showMessage('error', e instanceof Error ? e.message : 'Failed to add book')
    }
  }

  const handleUpdateBook = () => {
    if (!editingBook) return
    try {
      library.updateBook(editingBook, {
        title: bookForm.title,
        author: bookForm.author,
        genre: bookForm.genre,
        quantity: parseInt(bookForm.quantity)
      })
      setEditingBook(null)
      setBookForm({ title: "", author: "", isbn: "", genre: "", quantity: "1" })
      setBookDialogOpen(false)
      refresh()
      showMessage('success', 'Book updated successfully!')
    } catch (e) {
      showMessage('error', e instanceof Error ? e.message : 'Failed to update book')
    }
  }

  const handleDeleteBook = (isbn: string) => {
    try {
      library.removeBook(isbn)
      refresh()
      showMessage('success', 'Book removed successfully!')
    } catch (e) {
      showMessage('error', e instanceof Error ? e.message : 'Failed to remove book')
    }
  }

  const openEditBookDialog = (book: Book) => {
    setEditingBook(book.isbn)
    setBookForm({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      genre: book.genre,
      quantity: book.quantity.toString()
    })
    setBookDialogOpen(true)
  }

  // Borrower Management
  const [borrowerForm, setBorrowerForm] = useState({
    name: "",
    contact: "",
    membershipId: ""
  })
  const [editingBorrower, setEditingBorrower] = useState<string | null>(null)
  const [borrowerDialogOpen, setBorrowerDialogOpen] = useState(false)

  const handleAddBorrower = () => {
    try {
      library.addBorrower(
        borrowerForm.name,
        borrowerForm.contact,
        borrowerForm.membershipId
      )
      setBorrowerForm({ name: "", contact: "", membershipId: "" })
      setBorrowerDialogOpen(false)
      refresh()
      showMessage('success', 'Borrower added successfully!')
    } catch (e) {
      showMessage('error', e instanceof Error ? e.message : 'Failed to add borrower')
    }
  }

  const handleUpdateBorrower = () => {
    if (!editingBorrower) return
    try {
      library.updateBorrower(editingBorrower, {
        name: borrowerForm.name,
        contact: borrowerForm.contact
      })
      setEditingBorrower(null)
      setBorrowerForm({ name: "", contact: "", membershipId: "" })
      setBorrowerDialogOpen(false)
      refresh()
      showMessage('success', 'Borrower updated successfully!')
    } catch (e) {
      showMessage('error', e instanceof Error ? e.message : 'Failed to update borrower')
    }
  }

  const handleDeleteBorrower = (membershipId: string) => {
    try {
      library.removeBorrower(membershipId)
      refresh()
      showMessage('success', 'Borrower removed successfully!')
    } catch (e) {
      showMessage('error', e instanceof Error ? e.message : 'Failed to remove borrower')
    }
  }

  const openEditBorrowerDialog = (borrower: Borrower) => {
    setEditingBorrower(borrower.membershipId)
    setBorrowerForm({
      name: borrower.name,
      contact: borrower.contact,
      membershipId: borrower.membershipId
    })
    setBorrowerDialogOpen(true)
  }

  // Borrow/Return Management
  const [borrowForm, setBorrowForm] = useState({
    membershipId: "",
    isbn: ""
  })

  const handleBorrowBook = () => {
    try {
      library.borrowBook(borrowForm.membershipId, borrowForm.isbn)
      setBorrowForm({ membershipId: "", isbn: "" })
      refresh()
      showMessage('success', 'Book borrowed successfully!')
    } catch (e) {
      showMessage('error', e instanceof Error ? e.message : 'Failed to borrow book')
    }
  }

  const handleReturnBook = (membershipId: string, isbn: string) => {
    try {
      library.returnBook(membershipId, isbn)
      refresh()
      showMessage('success', 'Book returned successfully!')
    } catch (e) {
      showMessage('error', e instanceof Error ? e.message : 'Failed to return book')
    }
  }

  // Search
  const [searchQuery, setSearchQuery] = useState("")
  const [searchBy, setSearchBy] = useState<'all' | 'title' | 'author' | 'genre'>('all')
  
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return library.getAllBooks()
    return library.searchBooks(searchQuery, searchBy)
  }, [searchQuery, searchBy, refreshKey])

  // Get all data
  const books = library.getAllBooks()
  const borrowers = library.getAllBorrowers()
  const activeBorrows = library.getActiveBorrowRecords()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto py-8 px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Library Management System
          </h1>
          <p className="text-muted-foreground">Manage your books, borrowers, and transactions with ease</p>
        </div>

        {/* Alert Message */}
        {message && (
          <Alert className={`mb-6 ${message.type === 'error' ? 'border-destructive' : 'border-green-500'}`}>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{message.text}</AlertDescription>
          </Alert>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Books</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{books.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Available Books</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{books.reduce((acc, b) => acc + b.availableQuantity, 0)}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Borrowers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{borrowers.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Borrows</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeBorrows.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="books" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="books">
              <BookOpen className="mr-2 h-4 w-4" />
              Books
            </TabsTrigger>
            <TabsTrigger value="borrowers">
              <Users className="mr-2 h-4 w-4" />
              Borrowers
            </TabsTrigger>
            <TabsTrigger value="borrow-return">
              <RefreshCw className="mr-2 h-4 w-4" />
              Borrow/Return
            </TabsTrigger>
            <TabsTrigger value="search">
              <Search className="mr-2 h-4 w-4" />
              Search
            </TabsTrigger>
          </TabsList>

          {/* Books Tab */}
          <TabsContent value="books">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Book Management</CardTitle>
                    <CardDescription>Add, update, or remove books from your library</CardDescription>
                  </div>
                  <Dialog open={bookDialogOpen} onOpenChange={(open) => {
                    setBookDialogOpen(open)
                    if (!open) {
                      setEditingBook(null)
                      setBookForm({ title: "", author: "", isbn: "", genre: "", quantity: "1" })
                    }
                  }}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Book
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>{editingBook ? 'Edit Book' : 'Add New Book'}</DialogTitle>
                        <DialogDescription>
                          {editingBook ? 'Update the book information below' : 'Enter the details of the new book'}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="title">Title</Label>
                          <Input
                            id="title"
                            value={bookForm.title}
                            onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="author">Author</Label>
                          <Input
                            id="author"
                            value={bookForm.author}
                            onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="isbn">ISBN</Label>
                          <Input
                            id="isbn"
                            value={bookForm.isbn}
                            onChange={(e) => setBookForm({ ...bookForm, isbn: e.target.value })}
                            disabled={!!editingBook}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="genre">Genre</Label>
                          <Input
                            id="genre"
                            value={bookForm.genre}
                            onChange={(e) => setBookForm({ ...bookForm, genre: e.target.value })}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="quantity">Quantity</Label>
                          <Input
                            id="quantity"
                            type="number"
                            min="1"
                            value={bookForm.quantity}
                            onChange={(e) => setBookForm({ ...bookForm, quantity: e.target.value })}
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button onClick={editingBook ? handleUpdateBook : handleAddBook}>
                          {editingBook ? 'Update' : 'Add'} Book
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Author</TableHead>
                      <TableHead>ISBN</TableHead>
                      <TableHead>Genre</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Available</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {books.map((book) => (
                      <TableRow key={book.isbn}>
                        <TableCell className="font-medium">{book.title}</TableCell>
                        <TableCell>{book.author}</TableCell>
                        <TableCell className="font-mono text-sm">{book.isbn}</TableCell>
                        <TableCell>{book.genre}</TableCell>
                        <TableCell>{book.quantity}</TableCell>
                        <TableCell>{book.availableQuantity}</TableCell>
                        <TableCell>
                          {book.isAvailable() ? (
                            <Badge className="bg-green-500">Available</Badge>
                          ) : (
                            <Badge variant="secondary">All Borrowed</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => openEditBookDialog(book)}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteBook(book.isbn)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Borrowers Tab */}
          <TabsContent value="borrowers">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Borrower Management</CardTitle>
                    <CardDescription>Manage library members and their information</CardDescription>
                  </div>
                  <Dialog open={borrowerDialogOpen} onOpenChange={(open) => {
                    setBorrowerDialogOpen(open)
                    if (!open) {
                      setEditingBorrower(null)
                      setBorrowerForm({ name: "", contact: "", membershipId: "" })
                    }
                  }}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Borrower
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>{editingBorrower ? 'Edit Borrower' : 'Add New Borrower'}</DialogTitle>
                        <DialogDescription>
                          {editingBorrower ? 'Update the borrower information below' : 'Enter the details of the new borrower'}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="name">Name</Label>
                          <Input
                            id="name"
                            value={borrowerForm.name}
                            onChange={(e) => setBorrowerForm({ ...borrowerForm, name: e.target.value })}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="contact">Contact</Label>
                          <Input
                            id="contact"
                            value={borrowerForm.contact}
                            onChange={(e) => setBorrowerForm({ ...borrowerForm, contact: e.target.value })}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="membershipId">Membership ID</Label>
                          <Input
                            id="membershipId"
                            value={borrowerForm.membershipId}
                            onChange={(e) => setBorrowerForm({ ...borrowerForm, membershipId: e.target.value })}
                            disabled={!!editingBorrower}
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button onClick={editingBorrower ? handleUpdateBorrower : handleAddBorrower}>
                          {editingBorrower ? 'Update' : 'Add'} Borrower
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Membership ID</TableHead>
                      <TableHead>Borrowed Books</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {borrowers.map((borrower) => (
                      <TableRow key={borrower.membershipId}>
                        <TableCell className="font-medium">{borrower.name}</TableCell>
                        <TableCell>{borrower.contact}</TableCell>
                        <TableCell className="font-mono text-sm">{borrower.membershipId}</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {borrower.borrowedBooks.length > 0 ? (
                              borrower.borrowedBooks.map((isbn) => {
                                const book = library.getBook(isbn)
                                return (
                                  <Badge key={isbn} variant="outline" className="text-xs">
                                    {book?.title || isbn}
                                  </Badge>
                                )
                              })
                            ) : (
                              <span className="text-muted-foreground text-sm">None</span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => openEditBorrowerDialog(borrower)}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteBorrower(borrower.membershipId)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Borrow/Return Tab */}
          <TabsContent value="borrow-return">
            <div className="grid gap-6 md:grid-cols-2">
              {/* Borrow Book Card */}
              <Card>
                <CardHeader>
                  <CardTitle>Borrow Book</CardTitle>
                  <CardDescription>Issue a book to a borrower</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="borrow-membership">Membership ID</Label>
                      <Select
                        value={borrowForm.membershipId}
                        onValueChange={(value) => setBorrowForm({ ...borrowForm, membershipId: value })}
                      >
                        <SelectTrigger id="borrow-membership">
                          <SelectValue placeholder="Select borrower" />
                        </SelectTrigger>
                        <SelectContent>
                          {borrowers.map((borrower) => (
                            <SelectItem key={borrower.membershipId} value={borrower.membershipId}>
                              {borrower.name} ({borrower.membershipId})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="borrow-isbn">Book ISBN</Label>
                      <Select
                        value={borrowForm.isbn}
                        onValueChange={(value) => setBorrowForm({ ...borrowForm, isbn: value })}
                      >
                        <SelectTrigger id="borrow-isbn">
                          <SelectValue placeholder="Select book" />
                        </SelectTrigger>
                        <SelectContent>
                          {books.filter(b => b.isAvailable()).map((book) => (
                            <SelectItem key={book.isbn} value={book.isbn}>
                              {book.title} - {book.author} ({book.availableQuantity} available)
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <Button onClick={handleBorrowBook} className="w-full">
                      Borrow Book
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Active Borrows Card */}
              <Card>
                <CardHeader>
                  <CardTitle>Active Borrows</CardTitle>
                  <CardDescription>Currently borrowed books</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 max-h-[400px] overflow-auto">
                    {activeBorrows.length === 0 ? (
                      <p className="text-muted-foreground text-sm text-center py-8">No active borrows</p>
                    ) : (
                      activeBorrows.map((record, index) => {
                        const book = library.getBook(record.isbn)
                        const borrower = library.getBorrower(record.membershipId)
                        const isOverdue = record.isOverdue()
                        const daysUntilDue = record.getDaysUntilDue()
                        
                        return (
                          <div key={index} className="border rounded-lg p-4 space-y-2">
                            <div className="flex justify-between items-start">
                              <div className="space-y-1">
                                <p className="font-medium">{book?.title}</p>
                                <p className="text-sm text-muted-foreground">{borrower?.name}</p>
                                <p className="text-xs text-muted-foreground">
                                  Due: {record.dueDate.toLocaleDateString()}
                                </p>
                              </div>
                              {isOverdue ? (
                                <Badge variant="destructive">Overdue</Badge>
                              ) : daysUntilDue <= 3 ? (
                                <Badge className="bg-yellow-500">Due Soon</Badge>
                              ) : (
                                <Badge className="bg-green-500">Active</Badge>
                              )}
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              className="w-full"
                              onClick={() => handleReturnBook(record.membershipId, record.isbn)}
                            >
                              Return Book
                            </Button>
                          </div>
                        )
                      })
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Search Tab */}
          <TabsContent value="search">
            <Card>
              <CardHeader>
                <CardTitle>Search Books</CardTitle>
                <CardDescription>Find books by title, author, or genre</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <Input
                        placeholder="Search for books..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <Select value={searchBy} onValueChange={(value: any) => setSearchBy(value)}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Fields</SelectItem>
                        <SelectItem value="title">Title</SelectItem>
                        <SelectItem value="author">Author</SelectItem>
                        <SelectItem value="genre">Genre</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {searchResults.map((book) => (
                      <Card key={book.isbn}>
                        <CardHeader>
                          <CardTitle className="text-lg">{book.title}</CardTitle>
                          <CardDescription>{book.author}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Genre:</span>
                              <span>{book.genre}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">ISBN:</span>
                              <span className="font-mono text-xs">{book.isbn}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Available:</span>
                              <span className="font-semibold">
                                {book.availableQuantity} / {book.quantity}
                              </span>
                            </div>
                            <div className="pt-2">
                              {book.isAvailable() ? (
                                <Badge className="bg-green-500 w-full justify-center">Available</Badge>
                              ) : (
                                <Badge variant="secondary" className="w-full justify-center">All Borrowed</Badge>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {searchResults.length === 0 && searchQuery && (
                    <div className="text-center py-12">
                      <p className="text-muted-foreground">No books found matching your search</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
