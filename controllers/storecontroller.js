const Home=require('../models/home');
const Favourite =require('../models/favourite');
exports.gethome=(req,res,next)=>{
  res.render('./host/edit-Home',{pagetitle:'Add home'});
}


  exports.bookings=(req,res,next)=>{
    res.render('./store/bookings',{pagetitle:'Booking'});
  }
  exports.aboutus=(req,res,next)=>{
    res.render('./store/about-us',{pagetitle:'About us'});
  }
  exports.contactus=(req,res,next)=>{
    res.render('./store/contact-us',{pagetitle:'Contact us'});
  }
  exports.gethomedetails=(req,res,next)=>{
    const homeid=req.params.homeid;
    Home.findbyid(homeid).then(([homes])=>{
      const home=homes[0];
      res.render('./store/home-details',{pagetitle:'home details',home:home});
    })
       .catch(error=>{
        res.redirect('/home-list');



      
  
    });
 

  }
  exports.getfavourite=(req,res,next)=>{
    Favourite.getfavourite().then(([favourites])=>{
      Home.fetchAll((registerhomes)=>{
        const favdetailslist=favourites.map(id=>registerhomes.find(home=>home.id===id));
    
        res.render('./store/favourite',{favourites:favdetailslist,pagetitle:'my favourite'});
    
      });

    });
    }
  exports.postfavourites=(req,res,next)=>{
    
  Favourite.addtofavourite(req.body.id,(error)=>{
    if(error){
      console.log(error);
    }});
    res.redirect('/favourite');
  }
  exports.postdeletefavourite=(req,res,next)=>{
    const homeid=req.params.homeid;
    Favourite.deletebyid(homeid,(error)=>{
      if(error){
        console.log(error);
      }
      
    });
    res.redirect('/favourite');
    
  }
    
  
  
      
  

  
    


