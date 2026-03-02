// Mock Element SDK for local development
(function () {
  if (window.elementSdk) return;

  let currentConfig = {};

  window.elementSdk = {
    async init(options = {}) {
      currentConfig = { ...(options.defaultConfig || {}) };
      if (typeof options.onConfigChange === 'function') {
        options.onConfigChange(currentConfig);
      }
      return { isOk: true };
    },
    async setConfig(nextConfig = {}) {
      currentConfig = { ...currentConfig, ...nextConfig };
      return { isOk: true, data: currentConfig };
    },
    getConfig() {
      return currentConfig;
    }
  };
})();
