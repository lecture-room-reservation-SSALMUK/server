const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema({
    role: {
        type: Number,
        enum: [0, 1], // 0: student, 1: admin
        default: 0,
        required: true
    },
    userid: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true,
        index: true
    },
    classnumber: {
        type: String,
        required: true,
        unique: true
    },
    major: {
        type: String,
        required: true
    }
});

const User = mongoose.model('User', UserSchema);
module.exports = User;