import express from "express";
import path from 'path';
import superagent from 'superagent'
import initRout from './router/init.route'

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

app.use('/',initRout);

export default app;