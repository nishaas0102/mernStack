const multer = require('multer');
const path = require('path');
const uploadLocal = multer({
    storage: multer.diskStorage({
        destination: 'uploads/',
        filename: (req, file, cb) => {
            cb(null, Date.now() + path.extname(file.originalname));
        }
    }),
    limits: {
        fileSize: 1024 * 1024 * 2 // 2MB
    }

})
const uploadCloud = multer({
    storage: multer.memoryStorage(),
    limits: {fileSize: 1024 * 1024 * 2} 
})

module.exports = { uploadLocal, uploadCloud };