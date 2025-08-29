module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Make sure react-native-reanimated/plugin is the LAST plugin
      'react-native-reanimated/plugin',
    ],
  };
};