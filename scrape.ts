import https from 'https';
import fs from 'fs';

https.get('https://spmb.sultengprov.go.id/', {
  headers: {
    'User-Agent': 'Mozilla/5.0'
  }
}, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    
    // 1) Get CSRF token
    const csrfMatch = body.match(/<input type="hidden" name="csrf_tokencmsdatagoe" value="([^"]+)"/);
    const csrfToken = csrfMatch ? csrfMatch[1] : '';
    
    // 2) Get Cookies
    let cookies = res.headers['set-cookie'] || [];
    let cookieStr = cookies.map(c => c.split(';')[0]).join('; ');
    
    console.log('CSRF Token:', csrfToken);
    console.log('Cookies:', cookieStr);

    if (!csrfToken) return;

    // 3) POST to Datatables endpoint
    // We will ask for 1000 items to get everything at once
    const postData = new URLSearchParams({
      csrf_tokencmsdatagoe: csrfToken,
      draw: '1',
      start: '0',
      length: '1000',
      'search[value]': '',
      'search[regex]': 'false',
    }).toString();

    const options = {
      hostname: 'spmb.sultengprov.go.id',
      port: 443,
      path: '/getKuotaSekolah',
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData),
        'Cookie': cookieStr,
        'User-Agent': 'Mozilla/5.0',
        'X-Requested-With': 'XMLHttpRequest',
        'Referer': 'https://spmb.sultengprov.go.id/'
      }
    };

    const req = https.request(options, (res2) => {
      let dataChunks = [];
      res2.on('data', chunk => dataChunks.push(chunk));
      res2.on('end', () => {
        const fullData = Buffer.concat(dataChunks).toString();
        fs.writeFileSync('data.json', fullData);
        console.log('Saved to data.json', fullData.substring(0, 200));
      });
    });
    
    req.on('error', e => console.error(e));
    req.write(postData);
    req.end();
  });
}).on('error', e => console.error(e));
