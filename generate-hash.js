const bcrypt = require('bcryptjs');

const password = process.argv[2] || 'Ascot123';

bcrypt.hash(password, 10).then(hash => {
  console.log('\n✓ Password hash generated successfully!\n');
  console.log('Add this to your .env file:\n');
  console.log(`ADMIN_PASSWORD_HASH=${hash}\n`);
});