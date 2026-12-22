/** Twelve seconds of speech is well under this; anything larger is not one line. */
const MAX_AUDIO_BYTES = 400_000;
/** The same as base64 (four characters for three bytes), with room for the other fields. */
export const MAX_REQUEST_BYTES = Math.ceil((MAX_AUDIO_BYTES * 4) / 3) + 1_000;

/** An MP4 recording from base64, or an error: only what the app records is passed on. */
export function decodeRecording(value: unknown): Uint8Array<ArrayBuffer> {
  if (typeof value !== 'string') throw new Error('Missing recording.');
  const binary = atob(value);
  if (binary.length < 1_000 || binary.length > MAX_AUDIO_BYTES)
    throw new Error('Not one spoken line.');
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
  // Every MP4 file names its type in bytes four to seven.
  if (binary.slice(4, 8) !== 'ftyp') throw new Error('Not an MP4 recording.');
  return bytes;
}
