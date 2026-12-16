export interface UploadResult {
  url: string;
}

/**
 * Checks whether the current browser supports sharing a File via Web Share API
 * (primarily mobile browsers such as Android Chrome and iOS Safari).
 */
export function canShareFileNatively(file: File): boolean {
  if (typeof navigator === 'undefined') return false;
  if (typeof navigator.share !== 'function' || typeof navigator.canShare !== 'function') {
    return false;
  }
  try {
    return navigator.canShare({ files: [file] });
  } catch {
    return false;
  }
}

/**
 * Returns true if a prescription upload backend or Cloudinary unsigned preset
 * is configured via Vite environment variables.
 */
export function isCloudUploadConfigured(): boolean {
  const customEndpoint = import.meta.env.VITE_PRESCRIPTION_UPLOAD_URL?.trim();
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME?.trim();
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET?.trim();
  return Boolean(customEndpoint || (cloudName && uploadPreset));
}

/**
 * Uploads a prescription file to the configured backend endpoint or Cloudinary
 * unsigned upload preset and returns a shareable HTTPS URL.
 */
export async function uploadPrescriptionFile(file: File): Promise<UploadResult> {
  const customEndpoint = import.meta.env.VITE_PRESCRIPTION_UPLOAD_URL?.trim();
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME?.trim();
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET?.trim();

  if (customEndpoint) {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(customEndpoint, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Upload failed with status ${response.status}.`);
    }

    const data = (await response.json()) as { url?: string; secure_url?: string };
    const url = data.secure_url || data.url;
    if (!url || !url.startsWith('https://')) {
      throw new Error('Upload server did not return a valid HTTPS URL.');
    }
    return { url };
  }

  if (cloudName && uploadPreset) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);

    const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/auto/upload`;
    const response = await fetch(endpoint, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Cloud upload failed with status ${response.status}.`);
    }

    const data = (await response.json()) as { secure_url?: string };
    if (!data.secure_url || !data.secure_url.startsWith('https://')) {
      throw new Error('Cloud storage did not return a valid HTTPS URL.');
    }
    return { url: data.secure_url };
  }

  throw new Error('CLOUD_UPLOAD_NOT_CONFIGURED');
}
