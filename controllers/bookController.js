const Book = require("../models/Book");


//add new function to add new books
const addBook = async (req, res) => {
 
    const { title, author } = req.body;

    if (!title || !author) {
      return res.status(400).json({ msg: "Title and author are required" });
    }
     try {
    const newBook = await  Book.create(req.body);

    res.status(201).json({
      msg: "Book added successfully",
      book: newBook
    });

  } catch (error) { 
    res.status(500).json({
      msg: "Something went wrong",
      error: error.message
    });
  }
};






const reserveBooks = async (req, res) => {
  try{
  
  const { bookIds } = req.body;
//convert const to let 
  let reservedCount = 0;
// use for instead of foreach
 for(let i=0; i< bookIds.length;i++){
    await Book.findByIdAndUpdate(bookIds[i], { isAvailable: false });
    reservedCount++;
 }
  res
    .status(200)
    .json({ msg: "Books reserved successfully", count: reservedCount });
}catch(error){
  res.status(500).json({
    msg: "Something went wrong",
      error: error.message,
  });

}};


const deleteBook = async (req, res) => {
  try{
  const { id } = req.params;

  const deletedBook = await Book.findByIdAndRemove(id);

  if (!deletedBook) return res.status(404).json({ msg: "Book not found" });
  res.status(200).json({ msg: "Book deleted" });
}catch(error){
  console.log("Delet Book Error:", error);
  
    res.status(500).json({
    msg:"Something went wrong",
    error:error.message,
    });
   }
};


module.exports = { reserveBooks, deleteBook, addBook};
