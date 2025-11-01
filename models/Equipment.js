const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const EquipmentSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    classroom: {
        type: Schema.Types.ObjectId,
        ref: 'Classroom',
        required: true,
        index: true
    }
})

const Equipment = mongoose.model('Equipment', EquipmentSchema);
module.exports = Equipment;