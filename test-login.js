const http = require('http');

const req = http.request('http://localhost:4020/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  }
}, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Login Status:', res.statusCode);
    const cookies = res.headers['set-cookie'];
    console.log('Cookies:', cookies);
    
    if (cookies) {
      const meReq = http.request('http://localhost:4020/api/auth/me', {
        method: 'GET',
        headers: {
          'Cookie': cookies[0].split(';')[0]
        }
      }, (meRes) => {
        let meData = '';
        meRes.on('data', chunk => meData += chunk);
        meRes.on('end', () => {
          console.log('Me Status:', meRes.statusCode);
          console.log('Me Data:', meData);
        });
      });
      meReq.end();
    }
  });
});

req.write(JSON.stringify({ email: 'test@example.com', password: 'password' }));
req.end();
