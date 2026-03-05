const {ImageKit} = require("@imagekit/nodejs")

const ImagKitClient = new ImageKit({
   privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadFile(file) {
   const result = await ImagKitClient.files.uploadFile({
      files,
      fileName:"music_"+ Date.now(),
             folder:"Spotify_website_full_backend/music"
    })      
    return result;
}

module.exports = {uploadFile}