const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const userRoutes = require("./routes/user");
const movieRoutes = require("./routes/movie");
const app = express();
require('dotenv').config();


mongoose.connect(process.env.MONGODB_STRING);
let db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error"));
db.once("open", () => console.log("We're connected to the cloud database"));


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


//CORS (Cross-Origin Resource Sharing)
const corsOptions = {
	origin: ['http://localhost:5173', 'https://movie-app-vue-sanjuan.vercel.app'],
	credentials: true,
	optionsSuccessStatus: 200
};

app.use(cors(corsOptions));


app.use("/users", userRoutes);
app.use("/movies", movieRoutes);


if (require.main === module) {
	app.listen(process.env.PORT || 4000, () =>
		console.log(`API is now online on port ${process.env.PORT || 4000}`));
}

//Export both app and mongoose for testing purposes
module.exports = { app, mongoose };
