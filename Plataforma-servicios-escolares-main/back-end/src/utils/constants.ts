import * as path from 'path';

export const DEFAULT_PAGE_SIZE = 12;

export const expectedFieldNames = [
  'actNac',
  'bachilleratoCert',
  'constanciaDerechosIMSS',
  'curp',
  'compDomicilio',
  'pagoInscripcion',
  'pagoPrope',
  'foto',
  'registroInscripcion',
];

export const FILE_STORAGE_PATH = path.join(
  __dirname,
  '../../uploads/documents',
);
