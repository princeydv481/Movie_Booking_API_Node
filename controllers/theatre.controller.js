const theatreService = require('../services/theatre.service');
const {successResponseBody, errorResponseBody} = require('../utils/responsebody');

const create = async (req, res) => {
    try {
        const response = await theatreService.createTheatre(req.body);
        if(response.err){
            errorResponseBody.err = response.err;
            errorResponseBody.message = 'Validation Error on few required parameters';
            return res.status(response.code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        successResponseBody.message = 'Theatre successfully created!'
        return res.status(201).json(successResponseBody);
    } catch (err) {
        console.log(err);
        errorResponseBody.err = err;
        return res.status(500).json(errorResponseBody);
    }
}

const destroy = async(req, res) => {
    try {
        const response = await theatreService.deleteTheatre(req.params.id);

        if(response.err){
            errorResponseBody.err = response.err;
            return res.status(response.code).json(errorResponseBody);
        }

        successResponseBody.message = "Successfully deleted theatre of requested id";
        successResponseBody.data = response;

        return res.status(200).json(successResponseBody);
    } catch (error) {
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody);
    }
}


const getTheatre = async(req, res) => {
    try {
        const response = await theatreService.getTheatre(req.params.id);
        if(response.err){
            errorResponseBody.err = response.err;
            return res.status(response.code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        successResponseBody.message = 'Successfully fetched theatre data of given id';
        return res.status(200).json(successResponseBody);
    } catch (error) {
        console.log(error);
        errorResponseBody.err = error;

        return res.status(500).json(errorResponseBody);
        
    }
}

const getAllTheatre = async(req, res) => {
    try {
        const response = await theatreService.getAllTheatre();
        successResponseBody.data = response;
        successResponseBody.message = 'Successfully fetched all the theatres';
        return res.status(200).json(successResponseBody); 
    } catch (error) {
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody);
    }
}

module.exports = {
    create,
    destroy,
    getTheatre,
    getAllTheatre
}