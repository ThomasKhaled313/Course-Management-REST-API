const User = require("../models/users.model");
const httpStatusText = require("../utils/httpStatusText");
const asyncWrapper = require("../middlewares/asyncWrapper");
const appError = require("../utils/appError");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const generateJWT = require("../utils/generateJWT");

const getAllUsers = asyncWrapper(async (req, res) => {
  const limit = parseInt(req.query.limit) || 2;
  const page = parseInt(req.query.page) || 1;
  const skip = (page - 1) * limit;

  const users = await User.find({}, { __v: false, password: false })
    .limit(limit)
    .skip(skip);

  res.json({
    status: httpStatusText.SUCCESS,
    data: { users },
  });
});

const register = asyncWrapper(
    async (req, resp, next) => {
        let {firstName,lastName,email,password, role} = req.body;
      
        const oldUser = await User.findOne({email});

        if(oldUser){
            const error = appError.create('user already exists', 400, httpStatusText.FAIL);
            return next(error)
        }
        
        const hash = bcrypt.hashSync(password, 10);

        //generate JWT token
        const newUser = await User({firstName,lastName,email,password:hash, role , avatar: req.file.filename});

        const token = generateJWT({email: newUser.email, id: newUser._id, role: newUser.role});
        newUser.token = token;
        await newUser.save();

        resp.status(201).json({
            status: httpStatusText.SUCCESS,
            data: { newUser },
          });
        
        
    }
)

const login = asyncWrapper(async (req, resp, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return next(appError.create('Email and password are required', 400, httpStatusText.FAIL));
    }

    const user = await User.findOne({ email });
    if (!user) {
        return next(appError.create('Wrong email or password', 400, httpStatusText.FAIL));
    }

    const match = bcrypt.compareSync(password, user.password);

    if (!match) {
        return next(appError.create('Wrong email or password', 400, httpStatusText.FAIL));
    }
    const token = generateJWT({email: user.email, id: user._id, role: user.role});

    resp.status(200).json({
        status: httpStatusText.SUCCESS,
        data: {token},
        message: "Logged in Successfully"
    });
});



module.exports = {
    getAllUsers,
    register,
    login
}