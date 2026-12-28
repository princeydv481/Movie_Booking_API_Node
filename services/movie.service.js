const Movie = require('../models/movie.model');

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
    const response = await Movie.deleteOne({_id: id});
    return response;
}

module.exports = {
    getMovieById,
    deleteMovie
};