const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ReservationSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        index: true,
        required: true
    },
    classroom: {
        type: Schema.Types.ObjectId,
        ref: 'Classroom',
        index: true,
        required: true
    },
    start: {
        type: Number,
        required: true
    },
    end: {
        type: Number,
        required: true
    }
});

ReservationSchema.index({ Classroom: 1, start: 1 });

const Reservation = mongoose.model('Reservation', ReservationSchema);
module.exports = Reservation;