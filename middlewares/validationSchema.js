
const { body } = require('express-validator');
const validationSchedma = () =>{
    return [
            body('title')
            .notEmpty().withMessage('title req')
            .isLength({min: 2}).withMessage('minm len 2'),
            body('price')
            .notEmpty().withMessage('price req')
        ]
}

module.exports = {validationSchedma};