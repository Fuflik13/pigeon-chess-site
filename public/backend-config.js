// Local development may use the same-origin server on loopback only.
// Public deployments must receive an explicit HTTPS API origin from the Pages workflow.
const pigeonHost = window.location.hostname;
const pigeonLocalHost = pigeonHost === 'localhost' || pigeonHost === '127.0.0.1';

window.PIGEON_BACKEND_URL = window.PIGEON_BACKEND_URL ||
  (pigeonLocalHost ? window.location.origin : '');
