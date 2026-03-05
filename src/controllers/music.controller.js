const musicModel = require("../models/music.model")
const jwt = require("jsonwebtoken")
const {uploadFile} = require("../services/storage.service")


async function createMusic(req,res){

   const token = req.cookie.token;
   
   if(!token){
          return res.status(401).json({message:"Unauthorized"})
          }

         try{
             const decoded =    jwt.verify(token.process.env.JWT_SECRET)
             if(decoded.role !== "artist"){
                    return res.status(403).json({message:"you don't have access to creat an music"})
             }

         }catch(err){
            return res.status(401).json({message:"Unauthorized"})
         }


         const {title} =req.body;
         const{ file}  = req.file;



         const result = await uploadFile(file.buffer.toString('base64'))

         const music  =await musicModel.create({
            uri:result.uri,
            title,
            artist:decode.id
         })

         rs.status(201).json({
            message:"Music created successfully",
            music:{
               id:music._id,
               uri:music.uri,
               title:music.title,
               artist:music.artist
            }
         })



}

module.exports = {createMusic}