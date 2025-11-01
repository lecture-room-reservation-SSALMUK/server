const ExpressError = require('../utils/ExpressError');

const isAdmin = async (req, res, next) => {
    if (req.session.role != 1) {
        throw new ExpressError('you are not admin', 401);
    } else {
        next();
    }
}

module.exports = isAdmin;