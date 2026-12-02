import nextConfig from "eslint-config-next/core-web-vitals";

const config = [...nextConfig, {
  ignores: [".next/**", "next-env.d.ts", ".agents/**", ".codex/**"],
}];

export default config;