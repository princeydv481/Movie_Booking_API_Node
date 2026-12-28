const Movie = require('../models/movie.model');
const movieServices = require('../services/movie.service.js')

/**
 * controller fumction to create a new movie
 *  @returns movie created
 */

const errorResponseBody = {
    err: "",
    data: {},
    message: 'Something went wrong we cannot process request!',
    success: false
}

const successResponseBody = {
    err: "",
    data: {},
    message: 'Successfully processed the request',
    success: true
}

const createMovie = async (req, res) => {
    try{
        const movie = await Movie.create(req.body);
        return res.status(201).json({
            success: true,
            error: {},
            data: movie,
            message: 'Successfully created a new movie',
        })
    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            error: err,
            data: {},
            message: 'Something went wrong'
        });
        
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
        return res.status(200).json(successResponseBody)
    } catch (err) {
        console.log(err);
        return res.status(500).json(errorResponseBody);
        
    }
}

const deleteMovie = async (req, res) => {
    try {
        const response = await movieServices.deleteMovie(req.params.id);
        successResponseBody.data = response;
        successResponseBody.message = "Successfully deleted the movie";
        return res.status(200).json(successResponseBody);
    } catch (err) {
        console.log(err);
        errorResponseBody.err = err;
        return res.status(500).json(errorResponseBody);
    }
};

module.exports = {
    createMovie,
    deleteMovie,
    getMovie
}