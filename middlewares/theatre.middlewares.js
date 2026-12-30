const {errorResponseBody } = require('../utils/responsebody');

const validateTheatreCreateRequest = async (req, res, next) => {
    if(!req.body.name){
        errorResponseBody.message = "The name of the theatre is not present in the request";
        return res.status(400).json(errorResponseBody);
    }
    if(!req.body.pincode){
        errorResponseBody.message = "No theatre is present at this pincode";
        return res.status(400).json(errorResponseBody);
    }

    if(!req.body.city){
        errorResponseBody.message = "No theatre is present in requested city";
        return res.status(400).json(errorResponseBody);
    }
    next();
}

module.exports = {
    validateTheatreCreateRequest
}