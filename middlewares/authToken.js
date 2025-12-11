const jwt = require('jsonwebtoken');
const appError = require('../utils/appError');
const httpStatusText = require('../utils/httpStatusText')

module.exports = (req, resp ,next) => {
    const authHeader = req.headers['Authorization'] || req.headers['authorization'];
    const token = authHeader.split(' ')[1];
    if(!authHeader){
        const err = appError.create('token is required', 400, httpStatusText.ERROR);
        return next(err)
    }
    try {
        const currentUser = jwt.verify(token,process.env.JWT_SECRET_KEY);
        req.currentUser = currentUser;
        next();
    } catch (error) {
        const err = appError.create('invalid token', 401, httpStatusText.ERROR);
        return next(err)
    }
    
}