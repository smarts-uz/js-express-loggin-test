
var Rollbar = require('rollbar');
var rollbar = new Rollbar({
  accessToken: '7409934e026948229935280c9d0221d1', // your token
  captureUncaught: true,
  captureUnhandledRejections: true,
});
rollbar.log('Hello world! Rollbar integration successful.');

// 3️⃣ Optional: Throw an error to test automatic capture
throw new Error('Test error from FirstProject!');
