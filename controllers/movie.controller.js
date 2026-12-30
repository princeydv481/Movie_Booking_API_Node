const Movie = require('../models/movie.model');
const movieServices = require('../services/movie.service.js')
const {successResponseBody, errorResponseBody} = require('../utils/responsebody.js')

/**
 * controller fumction to create a new movie
 *  @returns movie created
 */


const createMovie = async (req, res) => {
    try{
        const response = await movieServices.createMovie(req.body);

        if(response.err){
            errorResponseBody.err = response.err;
            errorResponseBody.message = "Validation failed on few parameters of the request body";
            return res.status(response.code).json(errorResponseBody)
        }

        successResponseBody.data = response;
        successResponseBody.message = "Successfully created the movie";

        return res.status(201).json(successResponseBody)
    } catch (err) {
        console.log(err);
        errorResponseBody.err = err;
        return res.status(500).json(errorResponseBody);
        
    }
};

const getMovie = async (req, res) => {
    try {
        const response = await movieServices.getMovieById(req.params.id);
        if(response.err){
            errorResponseBody.err = response.err;
            return res.status(response.code).json(errorResponseBody)
        }
        successResponseBody.data = response;
        successResponseBody.message = "Successfully fetched the movie details"
        return res.status(200).json(successResponseBody)
    } catch (err) {
        console.log(err);
        return res.status(500).json(errorResponseBody);
        
    }
}

const deleteMovie = async (req, res) => {
    try {
        const response = await movieServices.deleteMovie(req.params.id);

        if(response.err){
            errorResponseBody.err = response.err;
            return res.status(response.code).json(errorResponseBody);
        }

        successResponseBody.data = response;
        successResponseBody.message = "Successfully deleted the movie";
        return res.status(200).json(successResponseBody);
    } catch (err) {
        console.log(err);
        errorResponseBody.err = err;
        return res.status(500).json(errorResponseBody);
    }
};


const updateMovie = async(req, res) => {
    try {
        const response = await movieServices.updateMovie(req.params.id, req.body);
        if(response.err){
            errorResponseBody.err = response.err;
            errorResponseBody.message = "The update we are trying to apply, doesn't apply to the schema"
            return res.status(response.code).json(errorResponseBody)
        }
        successResponseBody.data = response;
        return res.status(200).json(successResponseBody);
    } catch (err) {
        console.log(err);
        errorResponseBody = err;
        return res.status(500).json(errorResponseBody);
        
    }
}

const getMovies = async(req, res) => {
    try {
        const response = await movieServices.fetchMovies(req.query);
        if(response.err){
            errorResponseBody.err = response.err;
            return res.status(response.code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        return res.status(200).json(successResponseBody);
    } catch (err) {
        console.log(err);
        errorResponseBody.err = err;
        return res.status(500).json(errorResponseBody);
        
    }
}

module.exports = {
    createMovie,
    deleteMovie,
    getMovie,
    getMovies,
    updateMovie
}