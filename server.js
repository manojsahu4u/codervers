const http = require('http');
const express = require('express');
const app = express();
require('dotenv').config();
const bodyParser = require('body-parser')
const mongoose = require('mongoose');
const User = require('./model/user.model')
const Event = require('./model/event.model')
const Booking = require('./model/booking.model')
const bcrypt = require('bcrypt');
var jwt = require('jsonwebtoken');
var helmet = require('helmet');
var auth = require('./config/token');
const saltRounds = 10;

PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true })); 
app.use(bodyParser.json())
app.use(helmet());
mongoose.connect('mongodb://127.0.0.1:27017/task')                                                                                                                                                                          
  .then(() => console.log('Connected!'))
  .catch((err)=>{ console.log(error)});


app.post('/register', async (req,res) => {
    const user  = new User(req.body);
    try {
        const password = req.body.password;
        const salt = bcrypt.genSaltSync(saltRounds);
        const hashpassword = bcrypt.hashSync(password, salt);
        user.password = hashpassword;
        await user.save();
        res.send({status:"200", msg: "User created successfully"});
    }
    catch(err){
        res.send({status:"200",error: err});
    } 
});
app.post('/login', async (req,res) => {
    const user  = new User(req.body);
    try {
        let userdata = await User.findOne({email: req.body.email});
        const salt = bcrypt.genSaltSync(saltRounds);
        const hash = bcrypt.hashSync(req.body.password, salt);

        let valid = bcrypt.compareSync(userdata.password, hash);
        var token = jwt.sign({ userdata: userdata }, 'codeinverse');
        if(valid){
            res.send({status:"200", msg: "User login successfull", token: token});
        }
        else {
            res.send({status:"200", msg: "Invalid user"});
        }
    }
    catch(err){
        res.send({status:"200",error: err});
    }
});

app.post('/events', async (req,res) => {
    const event  = new Event(req.body);
    try {
        await event.save();
        res.send({status:"200", msg: "Event created successfully"});
    }
    catch(err){
        res.send({status:"200",error: err});
    } 
});
app.patch('/events/:id', async (req,res) => {
    console.log("in id");
    try {
        
        await Event.findByIdAndUpdate( req.params.id,req.body);
        res.send({status:"200", msg: "Event updated successfully"});
    }
    catch(err){
        res.send({status:"200",error: err});
    } 
});
app.post('/events/:id/publish', async (req,res) => {
    console.log("in id");
    try {
        req.body.status = true;
        await Event.findByIdAndUpdate(req.params.id, req.body);
        res.send({status:"200", msg: "Event Publish successfully"});
    }
    catch(err){
        res.send({status:"200",error: err});
    } 
});
app.post('/events/:id/cancel', async (req,res) => {
    console.log("in id");
    try {
        req.body.status = false;
        await Event.findByIdAndUpdate(req.params.id, req.body);
        res.send({status:"200", msg: "Event Cancel successfully"});
    }
    catch(err){
        res.send({status:"200",error: err});
    } 
});

app.get('/events/me', async (req,res) => { 
    try {
        let eventData = await Event.findOne({email: req.body.email});
        
        if(valid){
            res.send({status:"200", data: eventData});
        }
        else {
            res.send({status:"200", msg: "data not found"});
        }
    }
    catch(err){
        res.send({status:"200",error: err});
    }
});

app.get('/events/', async (req,res) => { 
    try {
        let eventData = await Event.find();
        
        if(valid){
            res.send({status:"200",  data: eventData});
        }
        else {
            res.send({status:"200", msg: "data not found"});
        }
    }
    catch(err){
        res.send({status:"200",error: err});
    }
});
app.get('/analytics/me', async (req,res) => { 
    try {
        let eventData = await Event.find();
        
        if(valid){
            res.send({status:"200", data: eventData});
        }
        else {
            res.send({status:"200", msg: "data not found"});
        }
    }
    catch(err){
        res.send({status:"200",error: err});
    }
});

app.post('/booking', async (req,res) => {
    const booking  = new Booking(req.body);
    try {
        await booking.save();
        res.send({status:"200", msg: "Booking created successfully"});
    }
    catch(err){
        res.send({status:"200",error: err});
    } 
});


app.get('/',(req,res)=>{
    res.send("Api running");
})

app.listen(PORT,()=>{                                                                                                                                                                                        
    console.log('Server listen port '+PORT);
})