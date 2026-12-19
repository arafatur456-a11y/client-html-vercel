import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // The design relies on plain <img> tags with fixed intrinsic sizes (logos, floor plans).
      "@next/next/no-img-element": "off",
    },
  },
  { ignores: [".next/**", "node_modules/**", "out/**", "next-env.d.ts"] },
];

export default config;
