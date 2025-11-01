const express = require('express');
const router = express.Router();
const Joi = require('joi');

const User = require('../models/User');
const Classroom = require('../models/Classroom');
const Equipment = require('../models/Equipment');
const Reservation = require('../models/Reservation');

const ExpressError = require('../utils/ExpressError');

const isLoggedIn = require('../middleware/isLoggedIn');


router.use(isLoggedIn);

router.get('/', async (req, res) => {
    const user = await User.findOne({ userid: req.session.userid });
    
    const reservations = await Reservation.find({ user: user._id });
    res.json({ reservations });
})

// 강의실 id로 예약한건지 조회하는거임.
router.get('/:id', async (req, res) => {
    const classroom = await Classroom.findById(req.params.id);
    if (!classroom) throw new ExpressError('classroom isnt exist', 404);

    const reservations = await Reservation.find({ classroom: classroom._id }).select();
    res.json({ reservations });
});

const validateReservate = (req, res, next) => {
    const reservateSchema = Joi.object({
        reservation: Joi.object({
            start: Joi.number().required(),
            end: Joi.number().required()
        }).required()
    })

    if (!req.body) req.body = {};
    const { error } = reservateSchema.validate(req.body);

    if (error) {
        const msg = error.details.map(el => el.message).join(', ');
        throw new ExpressError(msg, 400);
    } else {
        next();
    }
}

// id: 강의실 id임. 주의
router.post('/:id', validateReservate, async (req, res) => {
    const classroom = await Classroom.findById(req.params.id);
    if (!classroom) throw new ExpressError('classroom isnt exist', 404);

    const current = Math.floor(Date.now() / (1000 * 60 * 60));

    const { start, end } = req.body.reservation;
    if (start <= current) throw new ExpressError('too late to reservate', 400);
    
    const overlapping = await Reservation.findOne({
        classroom: classroom._id,
        $and: [
            { start: { $lt: end } },
            { end: { $gt: start } }
        ]
    })

    if (overlapping) throw new ExpressError('overlapping reservation', 400);

    const user = await User.findOne({ userid: req.session.userid });
    const reservation = new Reservation({
        classroom: classroom._id,
        user: user._id,
        ...req.body.reservation
    });

    await reservation.save();
    res.send('reservation succeed!');
})

// 여기 id는 예약 id임!! 주의
router.delete('/:id', async (req, res) => {
    const reservation = await Reservation.findById(req.params.id).populate('user');
    if (!reservation) throw new ExpressError('cant find reservation', 404);

    const user = await User.findOne({ userid: req.session.userid });
    if (!user.equals(reservation.user)) throw new ExpressError('you dont reservate this reservation', 400);

    await reservation.deleteOne();
    res.send('cancel succeed');
})

module.exports = router;