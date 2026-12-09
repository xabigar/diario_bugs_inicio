require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const { setUserLocals } = require('./middleware/auth');
const logger = require('./middleware/logger');

const app = express();

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Conectado a MongoDB'))
  .catch(err => console.error(err));
app.use(logger);
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 } // una hora
}));

app.use(setUserLocals);
 
app.get('/', (req, res) => res.render('home'));

const authRoutes = require('./routes/auth');
app.use('/auth', authRoutes);  

const bugRoutes = require('./routes/bugs');
app.use('/bugs', bugRoutes), 

// 404: nadie ha respondido
app.use((req, res) => {
  res.status(404).render('error', { message: 'Esa página no existe.' });
});
 
// 500: next(err) o error asíncrono
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', {
    message: 'Se ha producido un error en el servidor.'
  });
});



app.listen(process.env.PORT, () =>
  console.log(`Servidor en http://localhost:${process.env.PORT}`));
