const appError = require("../utils/appError");
const userRoles = require("../utils/userRoles");

module.exports = (role) => {
    return (req, resp, next) => {
        const userRole = req.currentUser.role;
        if(userRole !== userRoles.ADMIN){
            return next(appError.create('User is not authorized', 401));
        }
        next()
    }
}