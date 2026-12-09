
// Protege las rutas privadas
function isAuthenticated(req, res, next) {
  if (!req.session.userId) {
    return res.redirect('/auth/login');
  }
  next();
}
 
// userId y titulo disponibles en todas las vistas
function setUserLocals(req, res, next) {
  res.locals.userId = req.session.userId || null;
  res.locals.titulo = 'RepoBugs';
  next();
}
 
 
module.exports = { isAuthenticated, setUserLocals };

