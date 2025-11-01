const express = require('express');
const router = express.Router();

const authRouter = require('./auth');
const classroomRouter = require('./classroom');


router.use('/auth', authRouter);
router.use('/classroom', classroomRouter);


module.exports = router;