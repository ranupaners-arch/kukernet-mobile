const { expo } = require('./app.json');

const plugins = expo.plugins ?? [];
const localPlugins = [
  './plugins/with-android-ndk-version',
  './plugins/with-fmt-consteval-fix',
  './plugins/with-ios-sdkroot-auto',
];

module.exports = {
  ...expo,
  plugins: [...plugins, ...localPlugins.filter((plugin) => !plugins.includes(plugin))],
};
