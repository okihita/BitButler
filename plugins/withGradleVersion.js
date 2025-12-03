const { withDangerousMod } = require("expo/config-plugins");
const fs = require("fs");
const path = require("path");

const withGradleVersion = (config) => {
  return withDangerousMod(config, [
    "android",
    (config) => {
      const wrapperPropertiesPath = path.join(
        config.modRequest.platformProjectRoot,
        "gradle",
        "wrapper",
        "gradle-wrapper.properties"
      );

      let contents = fs.readFileSync(wrapperPropertiesPath, "utf-8");
      // Use a regex to replace the version, making it more robust
      contents = contents.replace(/gradle-[\d.]+-bin\.zip/, "gradle-8.13-bin.zip");
      fs.writeFileSync(wrapperPropertiesPath, contents);

      return config;
    },
  ]);
};

module.exports = withGradleVersion;
