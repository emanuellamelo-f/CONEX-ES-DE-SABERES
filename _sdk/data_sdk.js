// Mock Data SDK for local development
(function () {
  if (window.dataSdk) return;

  const storageKey = 'conexoes_aprovados_data';
  let handler = null;

  function read() {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function write(data) {
    localStorage.setItem(storageKey, JSON.stringify(data));
    if (handler && typeof handler.onDataChanged === 'function') {
      handler.onDataChanged(data);
    }
  }

  window.dataSdk = {
    async init(newHandler) {
      handler = newHandler;
      const data = read();
      if (handler && typeof handler.onDataChanged === 'function') {
        handler.onDataChanged(data);
      }
      return { isOk: true };
    },
    async create(item) {
      try {
        const data = read();
        const record = { ...item, __backendId: item.__backendId || crypto.randomUUID() };
        data.push(record);
        write(data);
        return { isOk: true, data: record };
      } catch (error) {
        return { isOk: false, error: String(error) };
      }
    },
    async delete(item) {
      try {
        const data = read();
        const id = item.__backendId || item.id;
        const next = data.filter((x) => (x.__backendId || x.id) !== id);
        write(next);
        return { isOk: true };
      } catch (error) {
        return { isOk: false, error: String(error) };
      }
    }
  };
})();
