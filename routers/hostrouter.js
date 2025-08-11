//core module

//External module
const express=require('express');


const hostrouter=express.Router();
const {gethome}=require('../controllers/homescontroller');
const {posthome}=require('../controllers/homescontroller');
const {gethosthomes}=require('../controllers/homescontroller');
const {postedithome}=require('../controllers/homescontroller');


const {getedithome}=require('../controllers/homescontroller');
const {postdeletehome}=require('../controllers/homescontroller');

hostrouter.get("/add-home",gethome);

hostrouter.post("/add-home",posthome);
hostrouter.get("/home-list",gethosthomes);
hostrouter.get("/edit-home/:homeid",getedithome);
hostrouter.post("/edit-home",postedithome);
hostrouter.post("/delete-home/:homeid",postdeletehome);

exports.hostrouter=hostrouter;
