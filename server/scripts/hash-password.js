const crypto = require('crypto');
const readline = require('readline');

if (!process.stdin.isTTY || typeof process.stdin.setRawMode !== 'function') {
  console.error('Run this command in an interactive terminal to enter the password securely.');
  process.exit(1);
}

process.stdout.write('Enter a strong admin password (minimum 12 characters): ');
process.stdin.setRawMode(true);
process.stdin.setEncoding('utf8');
process.stdin.resume();

let password = '';
const onInput = (character) => {
  if (character === '\u0003') {
    process.stdout.write('\nCancelled.\n');
    process.exit(1);
  }

  if (character === '\r' || character === '\n') {
    process.stdin.removeListener('data', onInput);
    process.stdin.setRawMode(false);
    process.stdin.pause();
    process.stdout.write('\n');

    if (password.length < 12 || password.length > 1024) {
      console.error('Password must be between 12 and 1024 characters.');
      process.exit(1);
    }

    const salt = crypto.randomBytes(16);
    const hash = crypto.scryptSync(password, salt, 64);
    password = '';
    console.log(`SHIVAM_ADMIN_PASSWORD_HASH=${salt.toString('hex')}:${hash.toString('hex')}`);
    return;
  }

  if (character === '\u007f' || character === '\b') {
    password = password.slice(0, -1);
    return;
  }

  if (character >= ' ') password += character;
};

process.stdin.on('data', onInput);
