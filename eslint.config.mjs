import next from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";
export default [
  ...next,
  ...typescript,
  { ignores: ["out/**", ".next/**"] },
  { rules: { "@next/next/no-img-element": "off" } },
];
