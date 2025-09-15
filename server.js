import express from 'express';
import multer from 'multer';
import cors from 'cors';

const app = express();
app.use(cors());
const upload = multer({ dest: 'uploads/' });

app.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  res.json({ filename: req.file.originalname });
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));
