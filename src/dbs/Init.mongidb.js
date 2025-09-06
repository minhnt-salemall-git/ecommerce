'use strict'
const mongoose = require('mongoose');
const connectString = `mongodb://localhost:27017/ecommerce`;
mongoose.connect( connectString).then( _=> conssole.log('database connected').catch(err => console.log(err)));
//dev
