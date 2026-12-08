require('dotenv').config();const express=require('express'),cors=require('cors'),mongoose=require('mongoose');const app=express();
app.use(cors());app.use(require('./middleware/requestLogger'));app.use(express.json());
mongoose.connect(process.env.MONGO_URI).then(()=>console.log('[DB] MongoDB connected')).catch(e=>console.error('[DB]',e.message));
require('./listeners/notificationListener');app.use('/api/v1',require('./routes/api'));
app.use((req,res)=>res.status(404).json({success:false,message:'Route not found'}));app.use((err,req,res,next)=>{console.error(err.message);if(err.name==='ValidationError')return res.status(400).json({success:false,message:'Validation failed',errors:Object.values(err.errors).map(x=>x.message)});if(err.code===11000)return res.status(409).json({success:false,message:'A record with this value already exists'});if(err.name==='CastError')return res.status(400).json({success:false,message:'Invalid identifier'});res.status(err.status||500).json({success:false,message:err.status?err.message:'Internal server error'})});
app.listen(process.env.PORT||5000,()=>console.log(`SwiftParcel API listening on ${process.env.PORT||5000}`));
