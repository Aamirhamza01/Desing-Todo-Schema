
const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
    const token = req.headers.token;

    if (!token) {
        return res.status(401).json({
            message: "Token not found"
        });
    }

    try {
        const decoded = jwt.verify(token, "secret123123");

        if (decoded.userId) {
            req.userId = parseInt(decoded.userId);
            next();
        } else {
            return res.status(403).json({
                message: "Token invalid"
            });
        }
    } catch (err) {
        return res.status(403).json({
            message: "Invalid token"
        });
    }
}

module.exports = {
    authMiddleware: authMiddleware
};
