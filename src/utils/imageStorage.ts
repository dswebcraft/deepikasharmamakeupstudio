// Ultra-reliable persistent image storage using IndexedDB with fallback to localStorage
// This prevents QuotaExceededError crashes when uploading multiple high-resolution photos.

const DB_NAME = 'DeepikaStudioDB';
const STORE_NAME = 'custom_images';
const DB_VERSION = 1;

let dbPromise: Promise<IDBDatabase> | null = null;

function getDB(): Promise<IDBDatabase> {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      if (typeof window === 'undefined' || !window.indexedDB) {
        reject(new Error('IndexedDB not supported'));
        return;
      }
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  return dbPromise;
}

// In-memory memory cache for instant synchronous access
const memoryCache: Record<string, string> = {};

// Save image data permanently
export async function savePersistentImage(key: string, dataUrl: string): Promise<void> {
  memoryCache[key] = dataUrl;
  try {
    const db = await getDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(dataUrl, key);
  } catch (err) {
    console.warn('IndexedDB save failed, falling back to localStorage', err);
    try {
      localStorage.setItem(`deepika_img_${key}`, dataUrl);
    } catch (lsErr) {
      console.warn('localStorage save also failed', lsErr);
    }
  }
}

// Load image data
export async function loadPersistentImage(key: string): Promise<string | null> {
  if (memoryCache[key]) {
    return memoryCache[key];
  }
  try {
    const db = await getDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => {
        const val = req.result as string || null;
        if (val) {
          memoryCache[key] = val;
        }
        resolve(val);
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    const lsVal = localStorage.getItem(`deepika_img_${key}`);
    if (lsVal) {
      memoryCache[key] = lsVal;
      return lsVal;
    }
    return null;
  }
}

// Load all images for a specific prefix or collection
export async function loadAllPersistentImages(): Promise<Record<string, string>> {
  const result: Record<string, string> = { ...memoryCache };
  try {
    const db = await getDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (cursor) {
          const key = String(cursor.key);
          const val = cursor.value as string;
          result[key] = val;
          memoryCache[key] = val;
          cursor.continue();
        } else {
          resolve(result);
        }
      };
      req.onerror = () => resolve(result);
    });
  } catch {
    // Fallback: scan localStorage
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('deepika_img_')) {
          const actualKey = k.replace('deepika_img_', '');
          const val = localStorage.getItem(k);
          if (val) {
            result[actualKey] = val;
            memoryCache[actualKey] = val;
          }
        }
      }
    } catch {}
    return result;
  }
}

// Clear all locally stored image overrides
export async function clearAllPersistentImages(): Promise<void> {
  // Clear memory cache
  for (const k of Object.keys(memoryCache)) {
    delete memoryCache[k];
  }
  try {
    const db = await getDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).clear();
  } catch (err) {
    console.warn('Failed clearing IndexedDB', err);
  }
  try {
    const toRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('deepika_img_')) {
        toRemove.push(k);
      }
    }
    toRemove.forEach((k) => localStorage.removeItem(k));
  } catch {}
}

// Compress image reliably to prevent massive memory usage
export function compressImageFile(file: File, maxDimension = 1200, quality = 0.85): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.onload = (e) => {
      const rawData = e.target?.result as string;
      if (!rawData) {
        reject(new Error('Empty file'));
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(rawData); // fallback to raw data if image loading fails
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          let width = img.naturalWidth || img.width;
          let height = img.naturalHeight || img.height;

          if (width > maxDimension || height > maxDimension) {
            if (width > height) {
              height = Math.round((height * maxDimension) / Math.max(width, 1));
              width = maxDimension;
            } else {
              width = Math.round((width * maxDimension) / Math.max(height, 1));
              height = maxDimension;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx && width > 0 && height > 0) {
            ctx.drawImage(img, 0, 0, width, height);
            const compressed = canvas.toDataURL('image/jpeg', quality);
            resolve(compressed);
          } else {
            resolve(rawData);
          }
        } catch {
          resolve(rawData);
        }
      };
      img.src = rawData;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Converts any Google Drive sharing link or file ID into a high-speed direct CDN image URL
 * that renders reliably on all mobile and desktop browsers.
 */
export function formatGoogleDriveDirectUrl(url: string): string {
  if (!url) return '';
  const trimmed = url.trim();

  // Match /file/d/FILE_ID
  const fileDMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileDMatch && fileDMatch[1]) {
    return `https://lh3.googleusercontent.com/d/${fileDMatch[1]}`;
  }

  // Match ?id=FILE_ID or &id=FILE_ID
  const idMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idMatch && idMatch[1]) {
    return `https://lh3.googleusercontent.com/d/${idMatch[1]}`;
  }

  // Match raw Google Drive ID (typically 25+ alphanumeric chars)
  if (/^[a-zA-Z0-9_-]{25,}$/.test(trimmed)) {
    return `https://lh3.googleusercontent.com/d/${trimmed}`;
  }

  return trimmed;
}
