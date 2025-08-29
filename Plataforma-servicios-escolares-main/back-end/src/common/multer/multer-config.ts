import { diskStorage } from 'multer';
import { extname } from 'path';
import { v4 as uuidv4 } from 'uuid';
import * as fs from 'fs';

// Multer Documents
export const documentsMulterConfig = {
  storage: diskStorage({
    destination: (req, file, cb) => {
      const dest = './uploads/documents';
      ensureDirectoryExists(dest);
      cb(null, dest);
    },
    filename: (req, file, cb) => {
      const uniqueFileName = `${uuidv4()}${extname(file.originalname)}`;
      cb(null, uniqueFileName);
    },
  }),
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Tipo de archivo no permitido'), false);
    }
  },
};

export const documentMulterfileFields = [
  { name: 'actNac', maxCount: 1 },
  { name: 'bachilleratoCert', maxCount: 1 },
  { name: 'constanciaDerechosIMSS', maxCount: 1 },
  { name: 'curp', maxCount: 1 },
  { name: 'compDomicilio', maxCount: 1 },
  { name: 'pagoInscripcion', maxCount: 1 },
  { name: 'pagoPrope', maxCount: 1 },
  { name: 'foto', maxCount: 1 },
  { name: 'registroInscripcion', maxCount: 1 },
];

// Multer Extensions

export const extensionMulterConfig = {
  storage: diskStorage({
    destination: (req, file, cb) => {
      const dest = './uploads/extensions';
      ensureDirectoryExists(dest);
      cb(null, dest);
    },
    filename: (req, file, cb) => {
      const uniqueFileName = `${uuidv4()}${extname(file.originalname)}`;
      cb(null, uniqueFileName);
    },
  }),
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['application/pdf'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Tipo de archivo no permitido'), false);
    }
  },
};

function ensureDirectoryExists(directory: string) {
  if (!fs.existsSync(directory)) {
    fs.mkdirSync(directory, { recursive: true });
  }
}
