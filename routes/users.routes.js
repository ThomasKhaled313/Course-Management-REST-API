const express = require('express');
const router = express.Router();
const multer = require('multer');

const diskStorage = multer.diskStorage({
    destination: function (req, file, callback){
        console.log('file', file);
        callback(null, 'uploads')
    },
    filename(req, file, callback){
        const ext = file.mimetype.split('/')[1];
        const filename = `user-${Date.now()}.${ext}`;
        callback(null, filename);
    },
    
})

const fileFilter = (req, file, callback) => {
    const type = file.mimetype.split('/')[0];
    if(type === 'image'){
        return callback(null,true);
    }
    return callback(appError.create('Must be an image', 400), false);
}

const upload = multer({storage: diskStorage, fileFilter})

const usersController = require('../controllers/users.controller');
const authToken = require('../middlewares/authToken');
const appError = require('../utils/appError');
//get all users

//register

//login

router.route('/')
    .get(authToken, usersController.getAllUsers)

router.route('/register')
    .post(upload.single('avatar'),usersController.register)    

router.route('/login')
    .post(usersController.login)       



module.exports = router