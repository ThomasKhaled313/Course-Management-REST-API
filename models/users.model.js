const { min } = require('lodash');
const mongoose = require('mongoose');
const validator = require('validator');
const userRoles = require('../utils/userRoles');

const userSchema = new mongoose.Schema({
    firstName: {
        type : String,
        required: true
    },
    lastName: {
        type : String,
        required: true
    },
    email: {
        type : String,
        required: true,
        unique: true,
        validate: [validator.isEmail, 'Email must be a valid one.']
    },
    password: {
        type : String,
        required: true,
        min : 6,
        max : 12 
    },
    token: {
        type : String,
    },
    role: {
        type: "String",
        enum: [userRoles.ADMIN, userRoles.USER],
        default: userRoles.USER
    },
    avatar: {
        type: "String",
        default: 'uploads/avatar.avif'
    }
})

module.exports = mongoose.model('User', userSchema)