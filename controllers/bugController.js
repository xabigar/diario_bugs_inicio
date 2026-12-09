const Bug = require('../models/Bug');
 
// GET /bugs/new
exports.showNewBug = (req, res) => {
  res.render('bugs/newBug', { errors: [], old: {} });
};
 
// POST /bugs/new
exports.createBug = async (req, res, next) => {
  try {
    const { title, description, severity } = req.body;
    await Bug.create({
      // el usuario sale de la sesión, no del formulario
      userId: req.session.userId,
      title,
      description,
      severity,
      solved: req.body.solved === 'on'
    });
    res.redirect('/bugs/mine');
  } catch (err) { next(err); }
};

exports.listMine = async (req, res, next) => {
  try {
    const bugs = await Bug.find({ userId: req.session.userId })
      .sort({ date: -1 });
    res.render('bugs/myBugs', { bugs });
  } catch (err) { next(err); }
};

