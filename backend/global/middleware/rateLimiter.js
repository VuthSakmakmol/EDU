const ipRequests = {};
const BLOCK_DURATION_MS = 60 * 1000;

module.exports = (req, res, next) => {
  const ip = req.ip;
  const now = Date.now();

  if (!ipRequests[ip]) {
    ipRequests[ip] = [];
  }

  // Remove old timestamps
  ipRequests[ip] = ipRequests[ip].filter(timestamp => now - timestamp < 1000);

  if (ipRequests[ip].length >= 10) {
    res.status(429).json({ error: 'Too many requests. You are temporarily blocked.' });
  } else {
    ipRequests[ip].push(now);
    next();
  }
};
