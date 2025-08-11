const Home=require('../models/home');


exports.posthome=(req,res,next)=>{
  
  const{housename,pernightcharge,location,photourl}=req.body;
  const home=new Home(housename,pernightcharge,location,photourl);
  home.save().then(()=>{
    res.redirect('/host/home-list');
  })
     .catch(error=>{
      res.redirect('/host/home-list');
     });


  
  
};
exports.postdeletehome=(req,res,next)=>{
  const homeid=req.params.homeid;
  Home.deletebyid(homeid)
  .then(()=>{
    res.redirect('/host/home-list');
  })
  .catch(error=>{
    res.redirect('/host/home-list');
    
    
  }
  );
  
  
}
exports.postedithome=(req,res,next)=>{
  
  const{id,housename,pernightcharge,location,photourl}=req.body;
  const home=new Home(housename,pernightcharge,location,photourl);
  home.id=id;
  home.save();
  res.redirect('/home-list');
  
}
exports.gethome=(req,res,next)=>{
  res.render('./host/edit-Home',{pagetitle:'Add home',editing:false});
}
exports.getedithome=(req,res,next)=>{
  const editing=req.query.editing ==='true';
  Home.findbyid(req.params.homeid)
  .then(([homes])=>{
    const home=homes[0];
    res.render('./host/edit-Home',{pagetitle:'Edit home',home:home,
      editing:editing});
    })
    .catch(error=>{
      res.redirect('/host/home-list');
    });



    }
  

exports.displayhomes=(req,res,next)=>{
  Home.fetchAll().then(([registerhomes])=>{
    
    res.render('./store/home-list',{registerhomes:registerhomes,pagetitle:'airbnb home'});

  });}
  
  exports.indexpage=(req,res,next)=>{
    Home.fetchAll().then(([registerhomes])=>{
    
    res.render('./store/index',{registerhomes:registerhomes,pagetitle:'airbnb home'});

  });}
  exports.gethosthomes=(req,res,next)=>{
    Home.fetchAll().then(([registerhomes])=>{
    
    res.render('./host/host-home-list',{registerhomes:registerhomes,pagetitle:'my homes'});

  });}