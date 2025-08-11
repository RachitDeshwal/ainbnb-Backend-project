//core module
const path=require('path');
//External module
const express=require('express');
const parsebode=require('body-parser');
const {notfound}=require('./controllers/errors');


const app=express();

app.use(parsebode.urlencoded());
app.set('view engine','ejs');
app.set('views','views');

//local module
const userouter=require('./routers/user');
const {hostrouter}=require('./routers/hostrouter');



app.use(userouter);

app.use("/host",hostrouter);
app.use(express.static(path.join(__dirname,'public')));
  

//for not found url
app.use(notfound);
const PORT=3005;

app.listen(PORT,()=>{
  console.log(`http://localhost:${PORT}`);
});