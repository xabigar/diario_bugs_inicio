const fs = require('fs');
const path = require('path');
 
const logDir = path.join(__dirname, '..', 'logs');
fs.mkdirSync(logDir, { recursive: true });
const logFile = path.join(logDir, 'access.log');
 
// Middleware de aplicación: anota cada petición recibida
module.exports = (req, res, next) => {
  const line = `${new Date().toISOString()} ` +
    `${req.method} ${req.originalUrl}\n`;
  fs.appendFileSync(logFile, line);
  next();
};
