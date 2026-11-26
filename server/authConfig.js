function getAuthConfig() {
  const userId = process.env.SHIVAM_ADMIN_ID;
  const value = process.env.SHIVAM_ADMIN_PASSWORD_HASH || '';
  const match = /^([a-f0-9]{32}):([a-f0-9]{128})$/i.exec(value);

  if (!userId || !match) return null;

  return {
    userId,
    passwordHash: {
      salt: Buffer.from(match[1], 'hex'),
      hash: Buffer.from(match[2], 'hex'),
    },
  };
}

module.exports = { getAuthConfig };
