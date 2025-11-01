const express = require('express');
const router = express.Router();
const Joi = require('joi');
const bcrypt = require('bcrypt');

const User = require('../models/User');
const ExpressError = require('../utils/ExpressError');

const registerSchema = Joi.object({
    user: Joi.object({
        userid: Joi.string().required(),
        password: Joi.string().required(),
        username: Joi.string().required(),
        classnumber: Joi.string().required(),
        major: Joi.string().required()
    }).required()
});
const validateRegister = (req, res, next) => {
    if (!req.body) req.body = {};
    const { error } = registerSchema.validate(req.body);

    if (error) {
        const msg = error.details.map(el => el.message).join(', ');
        throw new ExpressError(msg, 400);
    } else {
        next();
    }
}
router.post('/register', validateRegister, async (req, res) => {
    const bcryptPassword = await bcrypt.hash(req.body.user.password, 10);
    const newUser = new User({ ...req.body.user, role: 0, password: bcryptPassword });
    
    try {
        await newUser.save();
        res.send('register succeed');
    } catch (error) {
        if (error.code == 11000) {
            throw new ExpressError('already exist', 400);
        } else {
            throw error;
        }
    }
});

const validateUser = (req, res, next) => {
    const loginSchema = Joi.object({
        user: Joi.object({
            userid: Joi.string().required(),
            password: Joi.string().required()
        }).required()
    });

    if (!req.body) req.body = {};
    const { error } = loginSchema.validate(req.body);

    if (error) {
        const msg = error.details.map(el => el.message).join(', ');
        throw new ExpressError(msg, 400);
    } else {
        next();
    }
}
router.post('/login', validateUser, async (req, res) => {
    const { userid, password } = req.body.user;
    const user = await User.findOne({ userid: userid });

    if (!user) throw new ExpressError('disaccord id or password', 400);
    const isMatch = bcrypt.compare(password, user.password);
    if (!isMatch) throw new ExpressError('disaccord id or password', 400);
    
    req.session.userid = user.userid;
    req.session.username = user.username;
    req.session.role = user.role;

    res.send(`login success! (name: ${ user.username })`);
});

router.post('/logout', async (req, res) => {
    await req.session.destroy();
    res.clearCookie('connect.sid');
    res.send('logout success!!');
});

module.exports = router;