const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    limit: 5, // Limit each IP to 5 requests per `window` (here, per minute)
    message: {
        success: false,
        message: "Too many requests, please try again later."
    }
});
module.exports = limiter;