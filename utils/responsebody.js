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

 module.exports = {
    successResponseBody,
    errorResponseBody
 }