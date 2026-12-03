// Rate Limiter Middleware
const rateLimit = require("express-rate-limit");
const MAX_REQUESTS = 10; // Maximum number of requests allowed per window
const MINUTES = 1; // Time window in minutes

const rateLimiter = rateLimit({
  windowMs: MINUTES * 60 * 1000, // Time window in milliseconds
  max: MAX_REQUESTS, // Limit each IP to MAX_REQUESTS requests per windowMs
  message:
    "Too many requests from this IP, please try again after " +
    MINUTES +
    " minute",
});

module.exports = rateLimiter;
