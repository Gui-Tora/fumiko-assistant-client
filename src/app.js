import express from "express";
import path from 'path';
import morgan from 'morgan';


// intializations
const app = express();


//setting
app.set('port', process.env.PORT || 4000 );
app.set('views', path.join(__dirname,'views'));
app.set('appName','fumiko');
app.set('view engine', 'ejs');

//middleware
app.use( express.static(path.join(__dirname, '/public')));
app.use( express.static(path.join(__dirname, '/public/styles')));

app.get('/',(req, res)=>{
    res.render('index.ejs')
})

export default app;