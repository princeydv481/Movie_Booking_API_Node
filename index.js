const express = require('express');
const bodyParser = require('body-parser');
const env = require('dotenv');
const mongoose = require('mongoose');

const MovieRoutes = require('./routes/movie.routes');
const TheatreRoutes = require('./routes/theatre.routes');

env.config();
const app = express();

// configuring body parser
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// invoking routes
MovieRoutes(app);
TheatreRoutes(app);

app.listen(process.env.PORT, async () => {
    // this callback gets executed once we successfully start the server on the given port
    console.log(`Server is running on port ${process.env.PORT}`);
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log("connected");
    } catch (err) {
        console.log("Error", err);
    }
});