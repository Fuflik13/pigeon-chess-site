// Use the same Node.js server for localhost and private-LAN addresses.
const pigeonHost = window.location.hostname;
const pigeonLocalHost = pigeonHost === 'localhost' || pigeonHost === '127.0.0.1';
const pigeonPrivateHost =
  /^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(pigeonHost) ||
  /^192\.168\.\d{1,3}\.\d{1,3}$/.test(pigeonHost) ||
  /^172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}$/.test(pigeonHost);

window.PIGEON_BACKEND_URL = window.PIGEON_BACKEND_URL ||
  (pigeonLocalHost || pigeonPrivateHost ? window.location.origin : '');