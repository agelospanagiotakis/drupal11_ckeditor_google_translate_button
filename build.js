const webpack = require('webpack');
const config = require('./webpack.config.js');

webpack(config, (err, stats) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  const info = stats.toJson();
  if (info.errors.length) {
    console.error(info.errors);
    process.exit(1);
  }
  console.log('Build completed successfully');
  process.exit(0);
});
