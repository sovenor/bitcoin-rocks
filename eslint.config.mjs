import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Next 16 removed `next lint`; ESLint runs directly against this flat config.
// eslint-config-next 16 ships native flat configs, so no FlatCompat shim.
const eslintConfig = defineConfig([
	...nextVitals,
	...nextTs,
	globalIgnores([
		"forms-backend/**",
		"scripts/**",
		"deploy/**",
		".next/**",
		"node_modules/**",
		"next-env.d.ts",
	]),
]);

export default eslintConfig;
