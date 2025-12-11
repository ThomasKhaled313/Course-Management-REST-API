const { validationResult } = require("express-validator");
const Course = require("../models/course.model");
const httpStatusText = require("../utils/httpStatusText");
const asyncWrapper = require("../middlewares/asyncWrapper");
const AppError = require("../utils/appError");

// GET ALL
const getAllCourses = asyncWrapper(async (req, res) => {
  const limit = parseInt(req.query.limit) || 2;
  const page = parseInt(req.query.page) || 1;
  const skip = (page - 1) * limit;

  const courses = await Course.find({}, { __v: false })
    .limit(limit)
    .skip(skip);

  res.json({
    status: httpStatusText.SUCCESS,
    data: { courses },
  });
});

// GET SINGLE
const getSingleCourse = asyncWrapper(async (req, res, next) => {
  const id = req.params.id;

  const course = await Course.findById(id);
  if (!course) {
    return next(AppError.create("course not found", 404, httpStatusText.FAIL));
  }

  res.json({
    status: httpStatusText.SUCCESS,
    data: { course },
  });
});

// ADD COURSE
const addCourse = asyncWrapper(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(AppError.create("validation error", 400, httpStatusText.FAIL));
  }

  const { title, price } = req.body;
  const course = await Course.create({ title, price });

  res.status(201).json({
    status: httpStatusText.SUCCESS,
    data: { course },
  });
});

// UPDATE COURSE
const updateCourse = asyncWrapper(async (req, res, next) => {
  const id = req.params.id;

  const course = await Course.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!course) {
    return next(AppError.create("course not found", 404, httpStatusText.FAIL));
  }

  res.json({
    status: httpStatusText.SUCCESS,
    data: { course },
  });
});

// DELETE COURSE
const deleteCourse = asyncWrapper(async (req, res, next) => {
  const id = req.params.id;

  const course = await Course.findByIdAndDelete(id);

  if (!course) {
    return next(AppError.create("course not found", 404, httpStatusText.FAIL));
  }

  res.json({
    status: httpStatusText.SUCCESS,
    data: null,
  });
});

module.exports = {
  getAllCourses,
  getSingleCourse,
  addCourse,
  updateCourse,
  deleteCourse,
};
