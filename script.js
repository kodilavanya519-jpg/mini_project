let books = [
    "Python Programming",
    "Data Structures",
    "Database Management Systems",
    "Operating Systems",
    "Java Programming"
];

function displayBooks(list) {
    let bookList = document.getElementById("bookList");

    bookList.innerHTML = "";

    list.forEach(function(book) {
        let item = document.createElement("p");

        item.textContent = "📖 " + book;

        bookList.appendChild(item);
    });

    document.getElementById("totalBooks").textContent = books.length;

    document.getElementById("issuedBooks").textContent = 0;

    document.getElementById("availableBooks").textContent = books.length;
}

function addBook() {
    let name = document.getElementById("bookName").value.trim();

    if (name === "") {
        alert("Please enter a book name");
        return;
    }

    books.push(name);

    document.getElementById("bookName").value = "";

    displayBooks(books);

    alert("Book added successfully!");
}

function searchBooks() {
    let search = document.getElementById("searchBook").value.toLowerCase();

    let filteredBooks = books.filter(function(book) {
        return book.toLowerCase().includes(search);
    });

    displayBooks(filteredBooks);
}

function showMessage() {
    alert("Welcome to our Library Management System!");
}

displayBooks(books);