const User = require('../models/User');
 
// GET /auth/register
exports.showRegister = (req, res) => {
  res.render('auth/register', { errors: [], old: {} });
};
 
// POST /auth/register
exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).render('auth/register', {
        errors: [{ msg: 'Ese email ya está registrado' }],
        old: req.body
      });
    }
    // pre('save') hashea la contraseña
    await User.create({ name, email, password });
    res.redirect('/auth/login');
  } catch (err) { next(err); }
};

// GET /auth/login
exports.showLogin = (req, res) => {
  res.render('auth/login', { errors: [], old: {} });
};
 
// POST /auth/login
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).render('auth/login', {
        errors: [{ msg: 'Email o contraseña incorrectos' }],
        old: { email }
      });
    }
    req.session.userId = user._id.toString();
    res.redirect('/bugs/mine');
  } catch (err) { next(err); }
};
 
// GET /auth/logout
exports.logout = (req, res, next) => {
  req.session.destroy(err => {
    if (err) return next(err);
    res.clearCookie('connect.sid');
    res.redirect('/');
  });
};


