const express = require("express");
const router = express.Router();
const { reserveBooks, deleteBook, addBook } = require("../controllers/bookController");

router.post("/books", addBook)
router.post("/books/reserve", reserveBooks);
router.delete("/books/:id", deleteBook);

module.exports = router;
