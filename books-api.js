// Mock book API functions - in a real app, these would call your backend API

// Sample book data
const sampleBooks = [
    {
        id: 'book1',
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        genre: 'Classic',
        status: 'available'
    },
    {
        id: 'book2',
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        genre: 'Fiction',
        status: 'available'
    },
    {
        id: 'book3',
        title: '1984',
        author: 'George Orwell',
        genre: 'Science Fiction',
        status: 'available'
    },
    {
        id: 'book4',
        title: 'Pride and Prejudice',
        author: 'Jane Austen',
        genre: 'Romance',
        status: 'available'
    },
    {
        id: 'book5',
        title: 'The Hobbit',
        author: 'J.R.R. Tolkien',
        genre: 'Fantasy',
        status: 'available'
    },
    {
        id: 'book6',
        title: 'The Catcher in the Rye',
        author: 'J.D. Salinger',
        genre: 'Fiction',
        status: 'available'
    }
];

// Sample user books data
const userBooks = {
    reserved: [
        {
            id: 'book7',
            title: 'The Alchemist',
            author: 'Paulo Coelho',
            genre: 'Fiction',
            status: 'reserved'
        }
    ],
    reading: [
        {
            id: 'book8',
            title: 'Atomic Habits',
            author: 'James Clear',
            genre: 'Self-Help',
            status: 'reading'
        }
    ],
    returned: [
        {
            id: 'book9',
            title: 'Sapiens',
            author: 'Yuval Noah Harari',
            genre: 'Non-Fiction',
            status: 'returned'
        }
    ]
};

/**
 * Fetches books from the library
 * @returns {Promise<Array>}
 */
async function fetchBooks() {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 500));
    return sampleBooks.filter(book => book.status === 'available');
}

/**
 * Fetches more books (for pagination)
 * @returns {Promise<Array>}
 */
async function fetchMoreBooks() {
    // In a real app, this would fetch the next page of results
    await new Promise(resolve => setTimeout(resolve, 500));
    return [];
}

/**
 * Fetches user's books by status
 * @param {string} status - 'reserved', 'reading', or 'returned'
 * @returns {Promise<Array>}
 */
async function fetchUserBooks(status) {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 500));
    return userBooks[status] || [];
}

/**
 * Adds a new book to the library
 * @param {object} bookData 
 * @returns {Promise<{success: boolean, message?: string}>}
 */
async function addBook(bookData) {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Generate a random ID for the new book
    const newBook = {
        id: 'book' + Math.floor(Math.random() * 10000),
        ...bookData,
        status: 'available'
    };
    
    sampleBooks.push(newBook);
    return { success: true };
}

/**
 * Updates a book's status
 * @param {string} bookId 
 * @param {string} newStatus - 'reserved', 'reading', or 'returned'
 * @returns {Promise<{success: boolean, message?: string}>}
 */
async function updateBookStatus(bookId, newStatus) {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Find the book in sampleBooks
    const bookIndex = sampleBooks.findIndex(book => book.id === bookId);
    
    if (bookIndex !== -1) {
        const book = sampleBooks[bookIndex];
        
        // Remove from sampleBooks (since it's now checked out)
        sampleBooks.splice(bookIndex, 1);
        
        // Add to user's books
        if (!userBooks[newStatus]) {
            userBooks[newStatus] = [];
        }
        userBooks[newStatus].push({
            ...book,
            status: newStatus
        });
        
        return { success: true };
    } else {
        return { success: false, message: 'Book not found' };
    }
}

export { fetchBooks, fetchMoreBooks, fetchUserBooks, addBook, updateBookStatus };