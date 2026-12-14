"""
Application-Layer Network Packet Encryption (AES-256-GCM) for GyaanLab.
Provides authenticated encryption (AEAD) with 96-bit random nonces and SHA-256 key derivation.
"""
import base64
import hashlib
import json
import os
from typing import Any, Dict
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

PACKET_AAD = b"gyaanlab-packet-v1"


def _derive_key(secret: str) -> bytes:
    if not secret or len(secret.strip()) < 16:
        raise ValueError("PACKET_ENCRYPTION_KEY must be at least 16 characters.")
    return hashlib.sha256(secret.strip().encode("utf-8")).digest()


def encrypt_packet(payload: Dict[str, Any], secret: str) -> Dict[str, str]:
    """Encrypts a JSON-serializable dict into an AES-256-GCM packet envelope."""
    key = _derive_key(secret)
    nonce = os.urandom(12)  # 96-bit NIST-recommended GCM nonce
    plaintext = json.dumps(payload, separators=(",", ":"), sort_keys=True).encode("utf-8")
    ciphertext = AESGCM(key).encrypt(nonce, plaintext, PACKET_AAD)
    return {
        "alg": "AES-256-GCM",
        "nonce": base64.b64encode(nonce).decode("ascii"),
        "ciphertext": base64.b64encode(ciphertext).decode("ascii"),
    }


def decrypt_packet(envelope: Dict[str, Any], secret: str) -> Dict[str, Any]:
    """Decrypts and authenticates an AES-256-GCM packet envelope. Raises ValueError/InvalidTag on tampering."""
    if not isinstance(envelope, dict) or envelope.get("alg") != "AES-256-GCM":
        raise ValueError("Unsupported or malformed encrypted packet envelope.")
    key = _derive_key(secret)
    nonce = base64.b64decode(envelope["nonce"])
    ciphertext = base64.b64decode(envelope["ciphertext"])
    if len(nonce) != 12:
        raise ValueError("Invalid GCM nonce length.")
    plaintext = AESGCM(key).decrypt(nonce, ciphertext, PACKET_AAD)
    return json.loads(plaintext.decode("utf-8"))
