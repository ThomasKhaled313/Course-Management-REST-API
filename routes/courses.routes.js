const express = require('express');
const router = express.Router();

const coursesController = require('../controllers/courses.controller')
const {validationSchedma} = require('../middlewares/validationSchema');
const userRoles = require('../utils/userRoles');
const authToken = require('../middlewares/authToken');
const allowedTo = require('../middlewares/allowedTo');

router.route('/:id')
    .patch(coursesController.updateCourse)
    .delete(authToken, allowedTo(userRoles.ADMIN),coursesController.deleteCourse)
    .get(coursesController.getSingleCourse)



router.route('/')
    .get(coursesController.getAllCourses)
    .post(validationSchedma(),
    coursesController.addCourse
)

router


module.exports = router