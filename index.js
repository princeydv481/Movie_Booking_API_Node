const express = require('express');
const bodyParser = require('body-parser');
const env = require('dotenv');
const mongoose = require('mongoose');
const MovieRoutes = require('./routes/movie.routes');
const TheatreRoutes = require('./routes/theatre.routes')

env.config();
const app = express();


app.use(bodyParser.urlencoded({extended : true}));
app.use(bodyParser.json());

MovieRoutes(app); // invoking movie routes
TheatreRoutes(app); // invoking theatre routes

app.get('/home', (req, res) => {
    console.log("Hitting /home");

    return res.json({
        success : true,
        message : 'Fetched home'
    });
    
});

app.listen(process.env.PORT, async () => {
    // this callback gets executed, once we successfully start the server on the given
    console.log(`Server is running on port ${process.env.PORT}  !!!`);

    try {
        await mongoose.connect(process.env.DB_URL); // connected to mongo server
        console.log("connected");
        /* await Movie.create({
            name: "Baccha Party",
            description: "Baccha Party is a comedy movie",
            casts: ["Raju", "Shyam", "Babu Rao"],
            trailerUrl: "https://youtube.com/watch?v=example",
            language: "Hindi",
            releaseDate: "2025-10-10",
            director: "Sanket",
            releaseStatus: "RELEASED"
        });
        console.log("Movie created successfully");
        */
        
        
    } catch (err) {
        console.log("Error", err);
        
    }
});