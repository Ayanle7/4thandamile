export const tokenStorage = {
  getAccess() {
    return localStorage.getItem("access");
  },
  getRefresh() {
    return localStorage.getItem("refresh");
  },
  set(access: string, refresh?: string) {
    localStorage.setItem("access", access);
    if (refresh) localStorage.setItem("refresh", refresh);
  },
  clear() {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
  },
};