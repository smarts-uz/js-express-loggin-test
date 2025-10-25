const express = require('express');
const Rollbar = require('rollbar');

const rollbar = new Rollbar({
  accessToken: '7409934e026948229935280c9d0221d1',
  captureUncaught: true,
  captureUnhandledRejections: true,
  payload: {
    environment: 'development',
    code_version: '1.0.0',
  }
});

const app = express();

app.get('/', (req, res) => {
  rollbar.log('Hello world! Log test ishladi.');
  res.send('Rollbar test server ishlayapti!');
});

app.get('/info', (req, res) => {
  rollbar.info('Bu faqat informatsion log');
  res.send('Info log yuborildi.');
});

app.get('/warn', (req, res) => {
  rollbar.warning('Bu ogohlantirish logi');
  res.send('Warning log yuborildi.');
});

app.get('/error', (req, res) => {
  try {
    throw new Error('Bu test xato (try/catch orqali)');
  } catch (err) {
    rollbar.error('Xato ushlangan!', err);
    res.status(500).send('Xato ushlangan va Rollbar ga yuborildi.');
  }
});

app.get('/crash', (req, res) => {
  throw new Error('Bu critical test xatosi!');
});

app.use(rollbar.errorHandler());

const PORT = 6943;
app.listen(PORT, () => {
  console.log(`✅ Server ishga tushdi: http://localhost:${PORT}`);
  rollbar.log('Server ishga tushdi!');
});
