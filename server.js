const mongoose  = require('mongoose');
const app = require('./app')
const dotenv = require('dotenv');


dotenv.config({path:'./.env'})
    


const PORT = process.env.PORT || 4500;
app.listen(PORT,(req,res)=>{
    console.log('Server Has Started...')
    
})


mongoose.connect(process.env.CONN_STR)
.then(()=>{
    console.log('Database Connection Successful')
}).catch((err)=>{
    console.log('ERROR:',err)
});


