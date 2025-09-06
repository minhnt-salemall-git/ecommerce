const express = require('express');
const morgan = require('morgan');
const {default: helmet} = require('helmet');
const compression = require('compression');
const app = express();

// init middleware
// app.use(morgan('dev'));
app.use(morgan('dev'));
app.use(helmet());
app.use(compression());

//init database
require('./dbs/Init.mongidb');

//init router
app.get('/',(req, res, next)=>{
    const strCom = "helllo";
    return res.status(200).json({
        msg:"Welcome to carrot ",
        metaDataa: strCom.repeat(100000)
    })
})
//hanldling error

module.exports = app