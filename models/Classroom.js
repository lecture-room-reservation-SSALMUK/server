const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ClassroomSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    position: {
        type: String,
        required: true
    },
    maximum: {
        type: Number,
        required: true
    }
});

const Classroom = mongoose.model('Classroom', ClassroomSchema);
module.exports = Classroom;