const express = require('express');
const router = express.Router();
const Joi = require('joi');

const User = require('../models/User');
const Classroom = require('../models/Classroom');
const Equipment = require('../models/Equipment');
const ExpressError = require('../utils/ExpressError');
const isLoggedIn = require('../middleware/isLoggedIn');
const isAdmin = require('../middleware/isAdmin');


router.use(isLoggedIn, isAdmin);

router.get('/', async (req, res) => {
    const classrooms = await Classroom.find({});
    res.json(classrooms);
});

const validateClassroom = (req, res, next) => {
    const classroomSchema = Joi.object({
        classroom: Joi.object({
            name: Joi.string().required(),
            position: Joi.string().required(),
            maximum: Joi.number().min(0).required()
        }).required()
    });

    if (!req.body) req.body = {};
    const { error } = classroomSchema.validate(req.body);

    if (error) {
        const msg = error.details.map(el => el.message).join(', ');
        throw new ExpressError(msg, 400);
    } else {
        next();
    }
};

router.post('/', validateClassroom, async (req, res) => {
    const newClassroom = new Classroom({ ...req.body.classroom });

    await newClassroom.save();
    res.send('create classroom succeed');
});

router.put('/:id', validateClassroom, async (req, res) => {
    const classroom = await Classroom.findById(req.params.id);
    if (!classroom) throw new ExpressError('classroom cant find', 404);

    classroom.overwrite(req.body.classroom);
    await classroom.save();
    res.send('update succeed');
});

router.delete('/:id', async (req, res) => {
    const classroom = await Classroom.findById(req.params.id);
    if (!classroom) throw new ExpressError('classroom cant find', 404);

    await classroom.deleteOne();
    res.send('delete succeed');
})

router.get('/:id', async (req, res) => {
    const classroom = await Classroom.findById(req.params.id);
    if (!classroom) throw new ExpressError('classroom cant find', 404);

    res.json(classroom);
})

module.exports = router;