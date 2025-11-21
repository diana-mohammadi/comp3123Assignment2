import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

// just to get the current folder path
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// where and how we save the picture
const saveSpot = multer.diskStorage({
  destination: (req, file, cb) => {
    // put uploads inside /uploads folder
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: (req, file, cb) => {
    // make a simple random file name
    const randomName = Date.now() + '-' + Math.round(Math.random() * 999999);
    cb(null, randomName + path.extname(file.originalname));
  },
});

// only accept image files
function pictureFilter(req, file, cb) {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true); // ok
  } else {
    cb(new Error('Only image files allowed'), false);
  }
}

// final upload object
export const uploadPic = multer({
  storage: saveSpot,
  fileFilter: pictureFilter,
});
