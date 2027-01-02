const Theatre = require('../models/theatre.model');

/**
 * @param data -> object containing details of the theater to be created
 * @returns -> object with the new theater details
 */
const createTheatre = async (data) => {
    try {
        const response = await Theatre.create(data);
        return response;
    } catch (error) {
        if (error.name == 'ValidationError') {
            let err = {};
            Object.keys(error.errors).forEach((key) => {
                err[key] = error.errors[key].message;
            });
            return { err: err, code: 422 };
        }
        console.log(error);
        throw error;
    }
};

/**
 * @param id -> the unique id using which we can identify the theater to be deleted
 * @returns -> returns the deleted theater object
 */
const deleteTheatre = async (id) => {
    try {
        const response = await Theatre.findByIdAndDelete(id);
        if (!response) {
            return {
                err: 'Cannot fetch any theatre with given id',
                code: 404
            };
        }
        return response;
    } catch (error) {
        console.log(error);
        throw error;
    }
};

/**
 * @param id -> the unique id based on which we will fetch a theater
 * @returns -> returns the theater object fetched
 */
const getTheatre = async (id) => {
    try {
        const response = await Theatre.findById(id);
        if (!response) {
            return {
                err: "No theatre found by given id",
                code: 404
            };
        }
        return response;
    } catch (error) {
        console.log(error);
        throw error;
    }
};

/**
 * @param data -> the data to be used to filter out theaters based on city / pincode
 * @returns -> returns an object with the filtered content of theaters
 */
const getAllTheatre = async () => {
    try {
        const response = await Theatre.find({});
        return response;
    } catch (error) {
        console.log(error);
        throw error;
    }
};

/**
 * @param id -> the unique id to identify the theater to be updated
 * @param data -> data object to be used to update the theater
 * @returns -> returns the new updated theater object
 */
const updateTheatre = async (id, data) => {
    try {
        const response = await Theatre.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true
        });
        if (!response) {
            return {
                err: "No theatre found for the given id",
                code: 404
            };
        }
        return response;
    } catch (error) {
        if (error.name == 'ValidationError') {
            let err = {};
            Object.keys(error.errors).forEach((key) => {
                err[key] = error.errors[key].message;
            });
            return { err: err, code: 422 };
        }
        console.log(error);
        throw error;
    }
};

module.exports = {
    createTheatre,
    deleteTheatre,
    getTheatre,
    getAllTheatre,
    updateTheatre
};