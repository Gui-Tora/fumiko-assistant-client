import express from "express";
import path from 'path';
import superagent from 'superagent'
import conectionIo from './sockets/conection'

const URLACOUNT = 'https://fumiko-validator-cli.herokuapp.com'
// intializations
const app = express();


//setting
app.set('port', process.env.PORT || 1000 );
app.set('views', path.join(__dirname,'views'));
app.set('appName','fumiko');
app.set('view engine', 'ejs');

//middleware
app.use( express.static(path.join(__dirname, '/public')));
app.use( express.static(path.join(__dirname, '/public/styles')));
app.use(express.urlencoded({ extended: false }));


app.get('/',(req, res)=>{
    res.render('login.ejs',{
        title:'Sign in',
        status:'201'
    })
})

app.get('/register',(req, res)=>{
    res.render('register.ejs',{ title:'Create your Fumiko acount',})
})
app.post('/register',(req, res)=>{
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

app.post('/acount',(req, res)=>{
    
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
app.get('/acount',(req, res)=>{
    res.render('login.ejs',{
        title:'Sign in',
        status:'201'
    })
})
export default app;