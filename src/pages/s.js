require('http').createServer((req, res) => {
  console.log('User clicked or visited:', req.url);
  res.end('Hello World');
}).listen(3000, () => {
  console.log('Server running at http://127.0.0.1:3000/');
});
