import {
  db,
  type BushraDatabase,
  type CycleLogRecord,
  type DoseLogRecord,
  type GrowthMeasurementRecord,
  type LetterReadRecord,
  type MilestoneCheckRecord,
  type MomentRecord,
  type PhotoRecord,
  type SettingRow,
  type UserProfile,
} from '../db/database';

interface SerializedPhoto {
  id: string;
  profileId: string;
  stageKey: string;
  mimeType: string;
  base64: string;
  caption?: string;
  createdAt: string;
}

export interface BushraBackupPayload {
  profiles: UserProfile[];
  settings: SettingRow[];
  milestoneChecks: MilestoneCheckRecord[];
  moments: MomentRecord[];
  photos: SerializedPhoto[];
  growthMeasurements: GrowthMeasurementRecord[];
  cycleLogs: CycleLogRecord[];
  doseLogs: DoseLogRecord[];
  letters: LetterReadRecord[];
}

export interface BushraBackupFile {
  format: 'bushra-backup';
  version: 1;
  exportedAt: string;
  encrypted: boolean;
  salt?: string;
  iv?: string;
  ciphertext?: string;
  data?: BushraBackupPayload;
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBytes(b64: string): Uint8Array {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function blobToBase64(blob: unknown): Promise<string> {
  if (!blob) return '';
  if (blob instanceof Uint8Array) return bytesToBase64(blob);
  if (blob instanceof ArrayBuffer) return bytesToBase64(new Uint8Array(blob));
  if (typeof (blob as Blob).arrayBuffer === 'function') {
    const buf = await (blob as Blob).arrayBuffer();
    return bytesToBase64(new Uint8Array(buf));
  }
  if (typeof Blob !== 'undefined' && blob instanceof Blob && typeof FileReader !== 'undefined') {
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result;
        if (typeof result === 'string') {
          const commaIdx = result.indexOf(',');
          resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
        } else if (result instanceof ArrayBuffer) {
          resolve(bytesToBase64(new Uint8Array(result)));
        } else {
          resolve('');
        }
      };
      reader.onerror = () => reject(reader.error ?? new Error('BLOB_READ_FAILED'));
      reader.readAsDataURL(blob);
    });
  }
  return '';
}

function base64ToBlob(b64: string, mimeType: string): Blob {
  const bytes = base64ToBytes(b64);
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  return new Blob([copy.buffer], { type: mimeType || 'application/octet-stream' });
}

async function deriveAesKey(passphrase: string, salt: Uint8Array): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey(
    'raw',
    enc.encode(passphrase),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  const saltCopy = new Uint8Array(salt.byteLength);
  saltCopy.set(salt);
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: saltCopy.buffer,
      iterations: 100000,
      hash: 'SHA-256',
    },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function exportBushraBackup(
  passphrase?: string,
  database: BushraDatabase = db
): Promise<string> {
  const [
    profiles,
    settings,
    milestoneChecks,
    moments,
    photosRaw,
    growthMeasurements,
    cycleLogs,
    doseLogs,
    letters,
  ] = await Promise.all([
    database.profiles.toArray(),
    database.settings.toArray(),
    database.milestoneChecks.toArray(),
    database.moments.toArray(),
    database.photos.toArray(),
    database.growthMeasurements.toArray(),
    database.cycleLogs.toArray(),
    database.doseLogs.toArray(),
    database.letters.toArray(),
  ]);

  const photos: SerializedPhoto[] = await Promise.all(
    photosRaw.map(async (p) => ({
      id: p.id,
      profileId: p.profileId,
      stageKey: p.stageKey,
      mimeType: p.mimeType,
      base64: await blobToBase64(p.blob),
      caption: p.caption,
      createdAt: p.createdAt,
    }))
  );

  const payload: BushraBackupPayload = {
    profiles,
    settings,
    milestoneChecks,
    moments,
    photos,
    growthMeasurements,
    cycleLogs,
    doseLogs,
    letters,
  };

  const trimmedPass = passphrase?.trim() ?? '';
  if (trimmedPass.length > 0) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveAesKey(trimmedPass, salt);
    const plainBytes = new TextEncoder().encode(JSON.stringify(payload));
    const encryptedBuf = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv: iv.buffer },
      key,
      plainBytes
    );
    const file: BushraBackupFile = {
      format: 'bushra-backup',
      version: 1,
      exportedAt: new Date().toISOString(),
      encrypted: true,
      salt: bytesToBase64(salt),
      iv: bytesToBase64(iv),
      ciphertext: bytesToBase64(new Uint8Array(encryptedBuf)),
    };
    return JSON.stringify(file, null, 2);
  }

  const file: BushraBackupFile = {
    format: 'bushra-backup',
    version: 1,
    exportedAt: new Date().toISOString(),
    encrypted: false,
    data: payload,
  };
  return JSON.stringify(file, null, 2);
}

export async function restoreBushraBackup(
  rawJson: string,
  passphrase?: string,
  database: BushraDatabase = db
): Promise<{ profilesCount: number; photosCount: number }> {
  let parsed: BushraBackupFile;
  try {
    parsed = JSON.parse(rawJson) as BushraBackupFile;
  } catch {
    throw new Error('INVALID_BACKUP_JSON');
  }

  if (parsed.format !== 'bushra-backup' || parsed.version !== 1) {
    throw new Error('UNSUPPORTED_BACKUP_FORMAT');
  }

  let payload: BushraBackupPayload;
  if (parsed.encrypted) {
    const trimmedPass = passphrase?.trim() ?? '';
    if (!trimmedPass) {
      throw new Error('PASSPHRASE_REQUIRED');
    }
    if (!parsed.salt || !parsed.iv || !parsed.ciphertext) {
      throw new Error('CORRUPT_ENCRYPTED_BACKUP');
    }
    try {
      const salt = base64ToBytes(parsed.salt);
      const iv = base64ToBytes(parsed.iv);
      const ivCopy = new Uint8Array(iv.byteLength);
      ivCopy.set(iv);
      const cipher = base64ToBytes(parsed.ciphertext);
      const cipherCopy = new Uint8Array(cipher.byteLength);
      cipherCopy.set(cipher);
      const key = await deriveAesKey(trimmedPass, salt);
      const plainBuf = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: ivCopy.buffer },
        key,
        cipherCopy.buffer
      );
      payload = JSON.parse(new TextDecoder().decode(plainBuf)) as BushraBackupPayload;
    } catch {
      throw new Error('WRONG_PASSPHRASE');
    }
  } else {
    if (!parsed.data) throw new Error('EMPTY_BACKUP_DATA');
    payload = parsed.data;
  }

  const restoredPhotos: PhotoRecord[] = (payload.photos ?? []).map((p) => ({
    id: p.id,
    profileId: p.profileId,
    stageKey: p.stageKey,
    mimeType: p.mimeType,
    blob: base64ToBlob(p.base64, p.mimeType),
    caption: p.caption,
    createdAt: p.createdAt,
  }));

  await database.transaction(
    'rw',
    [
      database.profiles,
      database.settings,
      database.milestoneChecks,
      database.moments,
      database.photos,
      database.growthMeasurements,
      database.cycleLogs,
      database.doseLogs,
      database.letters,
    ],
    async () => {
      await Promise.all([
        database.profiles.clear(),
        database.settings.clear(),
        database.milestoneChecks.clear(),
        database.moments.clear(),
        database.photos.clear(),
        database.growthMeasurements.clear(),
        database.cycleLogs.clear(),
        database.doseLogs.clear(),
        database.letters.clear(),
      ]);

      if (payload.profiles?.length) await database.profiles.bulkPut(payload.profiles);
      if (payload.settings?.length) await database.settings.bulkPut(payload.settings);
      if (payload.milestoneChecks?.length) await database.milestoneChecks.bulkPut(payload.milestoneChecks);
      if (payload.moments?.length) await database.moments.bulkPut(payload.moments);
      if (restoredPhotos.length) await database.photos.bulkPut(restoredPhotos);
      if (payload.growthMeasurements?.length) await database.growthMeasurements.bulkPut(payload.growthMeasurements);
      if (payload.cycleLogs?.length) await database.cycleLogs.bulkPut(payload.cycleLogs);
      if (payload.doseLogs?.length) await database.doseLogs.bulkPut(payload.doseLogs);
      if (payload.letters?.length) await database.letters.bulkPut(payload.letters);
    }
  );

  return {
    profilesCount: payload.profiles?.length ?? 0,
    photosCount: restoredPhotos.length,
  };
}
