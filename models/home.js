const db=require('../utils/databaseutils');
const path=require('path');
const fs=require('fs');
const rootdir=require('../utils/path.util');
const { error } = require('console');
const Favourite = require('./favourite');
//fake database
const registerhomes=[];
const homepath=path.join(rootdir,'data','home.json');
module.exports=class Home{
  constructor(housename,pernightcharge,location,photourl){
    this.housename=housename;
    this.pernightcharge=pernightcharge;
    this.location=location;
    this.photourl=photourl;
  }
  save(){
    if(this.id){
      return db.execute('UPDATE homes SET housename=?,pernightcharge=?,location=?,photourl=? WHERE id=?',[this.housename,this.pernightcharge,this.location,this.photourl,this.id]);
      

    }
    else{
      return db.execute('INSERT INTO homes (housename,pernightcharge,location,photourl) VALUES (?,?,?,?)',[this.housename,this.pernightcharge,this.location,this.photourl]);
      

    }
    
    }
    
  static fetchAll(){
   return  db.execute('SELECT * FROM homes'); 
    }
  
  static findbyid(homeid){
    return db.execute('SELECT * FROM homes WHERE id=?',[homeid]);
    
  }
  static deletebyid(homeid){
    return db.execute('DELETE  FROM homes WHERE id=?',[homeid]);
    
   
  }

}