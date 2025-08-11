

//External module


const express=require('express');
const userouter=express.Router();
const homes=require('../controllers/homescontroller');
const bookhomes=require('../controllers/storecontroller');


userouter.get("/home-list",homes.displayhomes);
userouter.get("/bookings",bookhomes.bookings);
userouter.get("/favourite",bookhomes.getfavourite);
userouter.get("/",homes.indexpage);
userouter.get("/about-us",bookhomes.aboutus);
userouter.get("/contact-us",bookhomes.contactus);
userouter.get("/homes/:homeid",bookhomes.gethomedetails);
userouter.post("/favourites",bookhomes.postfavourites);
userouter.post("/favourite/delete-home/:homeid",bookhomes.postdeletefavourite);
module.exports=userouter;

