import { Router } from "express";
const router = Router();

const URLACOUNT = 'https://fumiko-validator-cli.herokurouter.com'
router.get('/',(req, res)=>{
    res.render('login.ejs',{
        title:'Sign in',
        status:'201'
    })
})
router.get('/acount',(req, res)=>{
    res.render('login.ejs',{
        title:'Sign in',
        status:'201'
    })
})


router.get('/register',(req, res)=>{
    res.render('register.ejs',{ title:'Create your Fumiko acount',})
})
router.post('/register',(req, res)=>{
    const userName = req.body.name
    const email = req.body.email
    const password = req.body.password

    superagent
    .post(`${URLACOUNT}/auth/login/signup`)
    .send({"username":userName,"email":email,'password':password})
    .end((err,resS)=>{
        if(err) {
            console.log(err)
        }
        if(resS.body.token) res.render('index.ejs',{ title:'Fumiko'})
    })
})

router.post('/acount',(req, res)=>{
    
    const email = req.body.email
    const password = req.body.password

    superagent
    .post(`${URLACOUNT}/auth/login/signin`)
    .send({"email":email,"password":password})
    .end((err,resS)=>{
        if(err) {
            if (err.status==401) res.render('login.ejs',{ title:'Create your Fumiko acount',status:'401'})
        }
        if(resS.body.token) res.render('index.ejs',{ title:'Fumiko',tokenU:resS.body.token})
    })

})
export default router;
