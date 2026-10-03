import nextTypescript from "eslint-config-next/typescript";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [...nextVitals, ...nextTypescript, { ignores: [".wrangler/**", "test-results/**", "playwright-report/**"] }];

export default eslintConfig;
