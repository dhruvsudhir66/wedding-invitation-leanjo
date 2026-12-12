import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}','./config/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink:'#151915', forest:'#202b22', moss:'#68745d', paper:'#eeeae0', gold:'#b9a477' }, fontFamily: { display:['var(--font-display)'], body:['var(--font-body)'], script:['var(--font-script)'] } } }, plugins: [] };
export default config;
