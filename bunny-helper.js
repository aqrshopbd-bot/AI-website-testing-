const crypto = require('crypto');
require('dotenv').config();

const BUNNY_PULL_ZONE_HOSTNAME = process.env.BUNNY_PULL_ZONE_HOSTNAME;
const BUNNY_SECURITY_KEY = process.env.BUNNY_SECURITY_KEY;

if (!BUNNY_PULL_ZONE_HOSTNAME || !BUNNY_SECURITY_KEY) {
    throw new Error('Bunny.net credentials are not defined in the environment variables.');
}

/**
 * Generates a secure, token-authenticated URL for a Bunny.net video.
 * @param {string} filePath - The path to the video file in your Bunny.net storage.
 * @param {number} [expirationTime=900] - The expiration time in seconds (defaults to 15 minutes).
 * @returns {string} The secure URL for the video.
 */
function getSecureUrl(filePath, expirationTime = 15 * 60) {
    const expires = Math.floor(Date.now() / 1000) + expirationTime;
    const path = `/${filePath}`;

    const hash = crypto
        .createHash('md5')
        .update(BUNNY_SECURITY_KEY + path + expires)
        .digest('hex');

    return `https://${BUNNY_PULL_ZONE_HOSTNAME}${path}?token=${hash}&expires=${expires}`;
}

module.exports = {
    getSecureUrl,
};
