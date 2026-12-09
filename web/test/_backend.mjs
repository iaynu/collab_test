// 브라우저에서는 /api 프록시가 백엔드로 넘긴다. 테스트에서는 같은 규칙으로 실제 백엔드(API_BASE)로 보낸다.
const realFetch = globalThis.fetch;
export function useRealBackend() {
  const base = process.env.API_BASE;
  if (!base) throw new Error("API_BASE가 없다. python ci/integration.py 로 실행하라");
  globalThis.fetch = (url, opts) => realFetch(new URL(String(url).replace(/^\/api/, ""), base), opts);
}
