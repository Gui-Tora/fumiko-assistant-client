import 'dotenv/config';
import express from "express";
import path from 'path';
import engine from "ejs-mate"
import databese from './dataBase'
import initRout from './router/init.route'
import session from 'express-session'
import flash from 'connect-flash'
import passport from "passport";
import morgan from "morgan";
import { } from "./libs/InitServer";

// intializations
const app = express();
databese
require('./passport/passport')

//setting
app.set('port', process.env.PORT || 1000);
app.set('appName', 'fumiko');
app.set('view engine', engine);
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, '/public')));
app.use(express.static(path.join(__dirname, '/public/styles')));

//middleware
app.use(morgan('dev'))
app.use(express.urlencoded({ extended: false }));
app.use(session({
    secret: process.env.SESSION_SECRET || 'fallback-secret-change-me',
    resave: false,
    saveUninitialized: false
}))
app.use(passport.initialize())
app.use(passport.session())
app.use(flash())

app.use((req, res, next) => {
    app.locals.signupMessage = req.flash('signupMessage');
    app.locals.signinMessage = req.flash('signinMessage');
    app.locals.user = req.user;
    app.locals.token = req.flash('token')

    next()
})

app.use('/', initRout);
export default app;