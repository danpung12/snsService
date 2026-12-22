export const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ??
  (process.env.NODE_ENV === "development"
    ? "http://localhost:4000"
    : "https://snsservice.onrender.com");

// 쿠키를 프론트 도메인에 두기 위해 운영에서도 Next rewrite 프록시를 거친다.
export const API_URL = "/api";

export const SOCKET_URL = BACKEND_URL;
