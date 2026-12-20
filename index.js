const express = require('express');
const bodyParser = require('body-parser');
const env = require('dotenv');

const mongoose = require('mongoose');

env.config();
const app = express();


app.use(bodyParser.urlencoded({extended : true}));
app.use(bodyParser.json());

app.get('/home', (req, res) => {
    console.log("Hitting /home");

    return res.json({
        success : true,
        message : 'Feteched home'
    });
    
});

app.listen(process.env.PORT, async () => {
    // this callback gets executed, once we successfully start the server on the given
    console.log(`Server is running on port ${process.env.PORT}`);

    try {
        await mongoose.connect(process.env.DB_URL); // connected to mongo server
        console.log("connected");
        
        
    } catch (err) {
        console.log("Error", err);
        
    }
});