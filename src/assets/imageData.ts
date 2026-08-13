// Doctor real photos mapped from newly uploaded uncorrupted binary files
import doctorCutoutCleanImgFile from './images/dr_omar_cutout_real_v2.png';
import clinicTreatmentBgImgFile from './images/dr_omar_celulas_madre_real_v2.jpg';
import drOmarStemCellsImgFile from './images/dr_omar_celulas_madre_real_v2.jpg';
import drOmarConsultorioImgFile from './images/dr_omar_consultorio_real_v2.jpg';
import drOmarEcografiaImgFile from './images/dr_omar_ecografia_real_v2.jpg';
import clinicBgImgFile from './images/clinic_bg.jpg';
import clinicEquipmentImgFile from './images/dr_omar_ecografia_real_v2.jpg';
import clinicEntranceImgFile from './images/dr_omar_consultorio_real_v2.jpg';
import whatsappQrImgFile from './images/aaom_diploma_official_real_v2.png';
import aaomCertificateImgFile from './images/aaom_diploma_official_real_v2.png';

const resolveImg = (file: any, fallbackPath: string): string => {
  if (typeof file === 'string' && file.length > 0 && file !== '[object Object]') return file;
  if (file && typeof file === 'object' && typeof file.default === 'string' && file.default.length > 0) {
    return file.default;
  }
  return fallbackPath;
};

export const doctorCutoutCleanImg = resolveImg(doctorCutoutCleanImgFile, "/images/dr_omar_cutout_real_v2.png");
export const clinicTreatmentBgImg = resolveImg(clinicTreatmentBgImgFile, "/images/dr_omar_celulas_madre_real_v2.jpg");
export const drOmarStemCellsImg = resolveImg(drOmarStemCellsImgFile, "/images/dr_omar_celulas_madre_real_v2.jpg");
export const drOmarConsultorioImg = resolveImg(drOmarConsultorioImgFile, "/images/dr_omar_consultorio_real_v2.jpg");
export const drOmarEcografiaImg = resolveImg(drOmarEcografiaImgFile, "/images/dr_omar_ecografia_real_v2.jpg");
export const clinicBgImg = resolveImg(clinicBgImgFile, "/images/dr_omar_consultorio_real_v2.jpg");
export const clinicEquipmentImg = resolveImg(clinicEquipmentImgFile, "/images/dr_omar_ecografia_real_v2.jpg");
export const clinicEntranceImg = resolveImg(clinicEntranceImgFile, "/images/dr_omar_consultorio_real_v2.jpg");
export const whatsappQrImg = resolveImg(whatsappQrImgFile, "/images/aaom_diploma_official_real_v2.png");
export const aaomCertificateImg = resolveImg(aaomCertificateImgFile, "/images/aaom_diploma_official_real_v2.png");

// Aliases for compatibility across components
export const doctorDeskImg = drOmarConsultorioImg;
export const doctorEcografiaImg = drOmarEcografiaImg;
export const doctorCelulasMadreImg = drOmarStemCellsImg;


