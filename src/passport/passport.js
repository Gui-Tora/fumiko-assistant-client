import passport from 'passport'
const localStrategy = require('passport-local').Strategy
import User from '../model/user.model'
import superagent from 'superagent';
import textToPath from "../libs/textToPath";

passport.serializeUser((user, done) => {
    done(null, user.id)
})
passport.deserializeUser(async (id, done) => {
    const user = await User.findById(id)
    done(null, user)
})

passport.use('local-signup', new localStrategy({
    usernameField: 'email',
    passwordField: 'password',
    passReqToCallback: true
}, async (req, email, password, done) => {
    const user = await User.findOne({ email })
    if (user) return done(null, false, req.flash('signupMessage', 'The mail is alredy token'))
    const newUser = new User()
    newUser.name = req.body.name
    newUser.email = email
    try {
        newUser.path = textToPath(req.body.name.substr(0, 1))
    } catch (error) {
        console.log(error);
    }
    newUser.password = newUser.encryPassword(password)
    await newUser.save()
    done(null, newUser)
}))

passport.use('local-signin', new localStrategy({
    usernameField: 'email',
    passwordField: 'password',
    passReqToCallback: true
}, async (req, email, password, done) => {
    const user = await User.findOne({ email: email });
    const url = process.env.API_URL || 'http://localhost:300/api/auth/signin'
    if (!user) {
        return done(null, false, req.flash('signinMessage', 'No User Found'));
    }
    if (!user.comparePassword(password)) {
        return done(null, false, req.flash('signinMessage', 'Incorrect Password'));
    }
    superagent
        .post(url)
        .send({
            "email": process.env.API_EMAIL,
            "password": process.env.API_PASSWORD
        })
        .end((err, res) => {
            if (err) console.error(err)
            console.log(`token linea 52 ${res.body.token}`)
            return done(null, user, req.flash('token', res.body.token));
        })
}))