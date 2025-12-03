const { withGradleProperties } = require("expo/config-plugins");

module.exports = (config) => {
  return withGradleProperties(config, (config) => {
    config.modResults.push({
      type: "property",
      key: "android.ndkVersion",
      value: "27.1.12297006",
    });
    return config;
  });
};
