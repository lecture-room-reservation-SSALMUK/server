require('dotenv').config();
const User = require('./models/User');
const bcrypt = require('bcrypt');
const mongoose = require('mongoose');

const userObject = {
    userid: 'admin',
    password: 'admin',
    username: 'admin',
    classnumber: 0,
    major: 'nothing'
}

const registerAdmin = async (obj) => {
    try {
        const bcryptPassword = await bcrypt.hash(obj.password, 10);
        const newUser = new User({ ...obj, role: 1, password: bcryptPassword });
    
        await newUser.save();
    } catch (error) {
        console.log(error);
    }
}

connectMongoose();
async function connectMongoose() {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('mongo connection success!!');

        await registerAdmin(userObject);
    } catch (error) {
        console.log('mongo connection fail..');
        console.log(error);
    } finally {
        await mongoose.connection.close();
        console.log('데이터베이스 연결 종료.');
    }
}

