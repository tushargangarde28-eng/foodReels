const ImageKit = require("imagekit");

if (!process.env.IMAGEKIT_PUBLIC_KEY) {
  throw new Error("IMAGEKIT_PUBLIC_KEY is undefined. Check dotenv.");
}

const imageKit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_url_ENDKIT,
});


async function uploadfile(file, fileName) {
    const result = await imageKit.upload({
        file: file,
        fileName: fileName
    })
    
    return result;
}

module.exports={
    uploadfile
}