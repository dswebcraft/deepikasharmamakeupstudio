// Ultra-reliable cross-device persistent image storage
// Connects to server-side `/api/images` backend so changes reflect on ALL devices (laptops, phones, tablets)
// Uses IndexedDB & localStorage for instant zero-latency caching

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

// In-memory cache for instant synchronous access
const memoryCache: Record<string, string> = {};
let isServerSyncInitialized = false;

// Trigger custom event so all mounted components update immediately
function broadcastSyncUpdate(images: Record<string, string>) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('studio_images_synced', {
        detail: { images, timestamp: Date.now() }
      })
    );
  }
}

// Fetch all latest images from server and update local storage
export async function syncImagesWithServer(): Promise<Record<string, string>> {
  try {
    const res = await fetch('/api/images');
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.images && typeof data.images === 'object') {
        const serverImgs: Record<string, string> = data.images;
        
        // Update memory cache
        Object.assign(memoryCache, serverImgs);

        // Store to IndexedDB
        try {
          const db = await getDB();
          const tx = db.transaction(STORE_NAME, 'readwrite');
          const store = tx.objectStore(STORE_NAME);
          for (const key of Object.keys(serverImgs)) {
            store.put(serverImgs[key], key);
          }
        } catch (dbErr) {
          console.warn('IndexedDB sync cache failed:', dbErr);
        }

        // Notify active components
        broadcastSyncUpdate(memoryCache);
        return memoryCache;
      }
    }
  } catch (err) {
    console.warn('Server image sync offline or unreachable:', err);
  }
  return memoryCache;
}

// Initialize server sync and listen for focus/tab switch on mobile/desktop
export function initCrossDeviceSync() {
  if (typeof window === 'undefined' || isServerSyncInitialized) return;
  isServerSyncInitialized = true;

  // Initial sync on app load
  syncImagesWithServer();

  // Auto-sync when user returns to tab (e.g. opens mobile browser after changing photo on laptop)
  window.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      syncImagesWithServer();
    }
  });

  window.addEventListener('focus', () => {
    syncImagesWithServer();
  });

  // Background polling every 20 seconds to keep live preview and other devices in sync
  setInterval(() => {
    if (document.visibilityState === 'visible') {
      syncImagesWithServer();
    }
  }, 20000);
}

// Save image data permanently on both local device AND centralized server for cross-device reflection
export async function savePersistentImage(key: string, dataUrl: string): Promise<void> {
  memoryCache[key] = dataUrl;
  
  // 1. Save to local IndexedDB/localStorage for instant feedback
  try {
    const db = await getDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(dataUrl, key);
  } catch (err) {
    try {
      localStorage.setItem(`deepika_img_${key}`, dataUrl);
    } catch (lsErr) {
      console.warn('localStorage save failed', lsErr);
    }
  }

  // 2. Broadcast local update immediately
  broadcastSyncUpdate(memoryCache);

  // 3. Send to Server Backend for Cross-Device Persistence (Laptop -> Mobile -> Cloud)
  try {
    await fetch('/api/images', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ key, dataUrl })
    });
  } catch (netErr) {
    console.error('Failed to persist image to central server:', netErr);
  }
}

// Load single image data (checks memory, server, IndexedDB, localStorage)
export async function loadPersistentImage(key: string): Promise<string | null> {
  if (memoryCache[key]) {
    return memoryCache[key];
  }

  // Check IndexedDB
  try {
    const db = await getDB();
    const val = await new Promise<string | null>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve((req.result as string) || null);
      req.onerror = () => resolve(null);
    });

    if (val) {
      memoryCache[key] = val;
      return val;
    }
  } catch {}

  // Check localStorage fallback
  try {
    const lsVal = localStorage.getItem(`deepika_img_${key}`);
    if (lsVal) {
      memoryCache[key] = lsVal;
      return lsVal;
    }
  } catch {}

  // Try to fetch from server
  try {
    const res = await fetch('/api/images');
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.images && data.images[key]) {
        memoryCache[key] = data.images[key];
        return data.images[key];
      }
    }
  } catch {}

  return null;
}

// Load all images
export async function loadAllPersistentImages(): Promise<Record<string, string>> {
  // First load from local DB
  const result: Record<string, string> = { ...memoryCache };
  try {
    const db = await getDB();
    await new Promise<void>((resolve) => {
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
          resolve();
        }
      };
      req.onerror = () => resolve();
    });
  } catch {}

  // Scan localStorage legacy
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

  // Fetch server latest and merge
  try {
    const res = await fetch('/api/images');
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.images) {
        Object.assign(result, data.images);
        Object.assign(memoryCache, data.images);
      }
    }
  } catch {}

  return result;
}

// Clear all image overrides locally and on server
export async function clearAllPersistentImages(): Promise<void> {
  for (const k of Object.keys(memoryCache)) {
    delete memoryCache[k];
  }
  try {
    const db = await getDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).clear();
  } catch {}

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

  try {
    await fetch('/api/images/reset', { method: 'POST' });
  } catch {}

  broadcastSyncUpdate({});
}

// Compress image reliably to prevent massive memory usage
export function compressImageFile(file: File, maxDimension = 1400, quality = 0.88): Promise<string> {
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
      img.onerror = () => resolve(rawData);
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
