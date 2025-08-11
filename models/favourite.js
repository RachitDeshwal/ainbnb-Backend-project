const db=require('../utils/databaseutils');
module.exports=class Favourite{
  static addtofavourite(id){
  }
  static getfavourite(callback){
    fs.readFile(favdatapath,(err,data)=>{
      callback(!err ? JSON.parse(data):[]);
    });
  }
  static deletebyid(homeid,callback){
    Favourite.getfavourite(homes=>{
       homes=homes.filter(h=>h!==homeid);
      fs.writeFile(favdatapath,JSON.stringify(homes),callback);
   } );}
  
  }
