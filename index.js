require("dotenv").config(); // the dotenv package is used to access environment variables
const express = require("express"); //express pulls in the express package
const cors = require("cors"); // cors is the cross origin resource sharing and is used to allow communication between different domains

const readingRoutes = require("./routes/reading"); // importing routes from routes directory

const app = express(); // creating an instance of express

app.use(cors()); // enabling cors to allow communication between different domains
app.use(express.json()); // enabling json parsing for express to read json data

app.use("/api", readingRoutes); // using the routes from routes directory

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Node Gateway running on port ${PORT}`); // Indicating that the server is running
});
