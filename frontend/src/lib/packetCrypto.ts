/**
 * Web Crypto API AES-256-GCM Network Packet Encryption Helper.
 * Uses 96-bit random nonces and SHA-256 derived keys; never embeds static secrets.
 */

const PACKET_AAD = new TextEncoder().encode("gyaanlab-packet-v1");

async function deriveAesKey(passphrase: string): Promise<CryptoKey> {
  const raw = new TextEncoder().encode(passphrase.trim());
  const hash = await crypto.subtle.digest("SHA-256", raw);
  return crypto.subtle.importKey("raw", hash, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
}

export interface EncryptedPacketEnvelope {
  alg: "AES-256-GCM";
  nonce: string;
  ciphertext: string;
}

export async function encryptNetworkPacket(
  payload: Record<string, unknown>,
  passphrase: string
): Promise<EncryptedPacketEnvelope> {
  const key = await deriveAesKey(passphrase);
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const plaintext = new TextEncoder().encode(JSON.stringify(payload));
  const encrypted = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce, additionalData: PACKET_AAD },
    key,
    plaintext
  );
  return {
    alg: "AES-256-GCM",
    nonce: btoa(String.fromCharCode(...nonce)),
    ciphertext: btoa(String.fromCharCode(...new Uint8Array(encrypted))),
  };
}
