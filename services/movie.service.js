const Movie = require('../models/movie.model');

const createMovie = async(data) => {
    try {
        const movie = await Movie.create(data);
        return movie;
    } catch (error) {
        if(error.name == 'ValidationError'){
            let err = {};
            Object.keys(error.errors).forEach((key) => {
                err[key] = error.errors[key].message;                
            });
            return { err, code: 422};
        }
        throw error;
        
    }
}

const getMovieById = async(id) => {
    const movie = await Movie.findById(id);
    if(!movie){
        return{
            err: "No movie found with corresponding id.",
            code: 404
        }
    };
    return movie;
}

const deleteMovie = async(id) => {
    try {
        const response = await Movie.findByIdAndDelete(id);
        if(!response){
            return{
                err: "No movie found of requested ID",
                code: 404
            }
        }
        return response;
    } catch (error) {
        console.log(error);
        return error;
        
    }
}

const updateMovie = async(id, data) => {
    try {
        const movie = await Movie.findByIdAndUpdate(id, data, {new:true, runValidators:true});
        return movie;
    } catch (error) {
        if(error.name == 'ValidationError'){
            let err = {};
            Object.keys(error.errors).forEach((key) => {
                err[key] = error.errors[key].message;                
            });
            return { err, code: 422};
        }
        throw error;
        
    }
}

const fetchMovies = async(filter) => {
    let query = {};
    if(filter.name){
        query.name = filter.name;
    }
    let movies = await Movie.find(query);
    if(!movies){
        return {
            err: 'Not able to find queried movie(s)',
            code: 404
        };
    }
    return movies;
};

module.exports = {
    createMovie,
    getMovieById,
    deleteMovie,
    updateMovie,
    fetchMovies
};