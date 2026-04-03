const { PdfReader } = require('pdfreader');

new PdfReader().parseFileItems('public/AURUM_EGYPT_Package_Library_2026.pdf', (err, item) => {
  if (err) console.error(err);
  else if (!item) console.log('Done.');
  else if (item.text) console.log(item.text);
});
