import { Router } from "express";
import passport from 'passport'
const router = Router();
import * as middlewar from "../middlewares";

//GET
router.get('/',(req, res)=>{
    //home
    res.render('index.ejs',{title:'Home',})
})
router.get('/signup',(req, res)=>{
    //register o sigUp
    res.render('register.ejs',{ title:'Create your Fumiko acount',})
})

router.get('/signin',(req, res)=>{
    //iniciar sesion o SignIn
    res.render('login.ejs',{ title:'Create your Fumiko acount',})
})

router.get('/acount', middlewar.isAutenticated ,(req, res)=>{
    res.render('fumiko.ejs',{ title:'Create your Fumiko acount',})
})

router.get('/logout', (req, res, next) => {
    req.logout();
    res.redirect('/');
});

//POST
router.post('/signup', passport.authenticate('local-signup', {
    //register o sigUp
    successRedirect: '/acount',
    failureRedirect: '/signup',
    passReqToCallback: true
}))
router.post('/signin', passport.authenticate('local-signin', {
    //iniciar sesion o SignIn
    successRedirect: '/acount',
    failureRedirect: '/signin',
    passReqToCallback: true
}))

export default router;
