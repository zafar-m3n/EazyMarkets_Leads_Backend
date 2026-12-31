const { rateLimit } = require("express-rate-limit");
const { resError } = require("../utils/responseUtil");

const MINUTE_MS = 60 * 1000;

// shortcut: each PM2 process counts on its own, so the real limit is up to this times the number of processes.
// Use a shared store if that becomes too loose.
const createLimiter = (options) =>
  rateLimit({
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => resError(res, "Too many requests. Please wait a little and try again.", 429),
    ...options,
  });

const byUser = (req) => `user-${req.user.id}`;

const ipLimiter = createLimiter({ windowMs: MINUTE_MS, limit: 1000 });
const loginLimiter = createLimiter({ windowMs: 15 * MINUTE_MS, limit: 30, skipSuccessfulRequests: true });
const userLimiter = createLimiter({ windowMs: MINUTE_MS, limit: 240, keyGenerator: byUser });
const leadLimiter = createLimiter({ windowMs: 60 * MINUTE_MS, limit: 300, keyGenerator: byUser });

module.exports = { ipLimiter, loginLimiter, userLimiter, leadLimiter };
