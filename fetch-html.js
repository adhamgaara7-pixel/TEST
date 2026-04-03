import https from 'https';

https.get('https://aurum-egypt.com/', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    const instagramMatch = data.match(/href="([^"]*instagram[^"]*)"/i);
    const logoMatch = data.match(/src="([^"]*logo[^"]*)"/i);
    const fontsMatch = data.match(/family=([^"&]*)/g);
    
    console.log('Instagram:', instagramMatch ? instagramMatch[1] : 'Not found');
    console.log('Logo:', logoMatch ? logoMatch[1] : 'Not found');
    console.log('Fonts:', fontsMatch);
    
    // Also try to find all image tags to see if there's a logo
    const imgMatches = data.match(/<img[^>]+src="([^">]+)"/g);
    console.log('Images:', imgMatches ? imgMatches.slice(0, 10) : 'None');
    
    // Also try to find colors
    const colorMatches = data.match(/color:\s*(#[0-9a-fA-F]{3,6})/g);
    const bgMatches = data.match(/background-color:\s*(#[0-9a-fA-F]{3,6})/g);
    console.log('Colors:', colorMatches ? colorMatches.slice(0, 5) : 'None');
    console.log('BgColors:', bgMatches ? bgMatches.slice(0, 5) : 'None');
  });
}).on('error', (err) => {
  console.log('Error: ' + err.message);
});
