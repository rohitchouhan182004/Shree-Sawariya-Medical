import { STORE_INFO } from '../data/store';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getGeneralOrderUrl(): string {
  return buildWhatsAppUrl(
    `Hello ${STORE_INFO.name}, I would like to enquire about ordering medicines.`
  );
}

export function getCategoryEnquiryUrl(categoryName: string): string {
  return buildWhatsAppUrl(
    `Hello ${STORE_INFO.name}, I would like to enquire about ${categoryName} medicines. Please let me know availability and pricing.`
  );
}

export function getMedicineRequestUrl(medicineName: string, quantity?: string): string {
  const cleanName = medicineName.trim();
  const cleanQty = quantity?.trim();
  const qtyPart = cleanQty ? ` (Quantity: ${cleanQty})` : '';
  return buildWhatsAppUrl(
    `Hello ${STORE_INFO.name}, I would like to request/enquire about: "${cleanName}"${qtyPart}. Please confirm availability and price.`
  );
}

export function getPrescriptionWhatsAppUrl(fileName?: string): string {
  const fileNote = fileName
    ? ` I have my prescription ready (${fileName}) and will attach it in this chat.`
    : ` I will attach my prescription photo/PDF in this chat.`;
  return buildWhatsAppUrl(
    `Hello ${STORE_INFO.name}, I am sharing my prescription to check medicine availability.${fileNote} Please verify and confirm.`
  );
}
