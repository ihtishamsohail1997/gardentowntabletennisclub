import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { navy:'#040c26', panel:'#0a1b40', cyan:'#1f9bf2', crimson:'#e11d34' }, fontFamily:{ sans:['Inter','Arial','sans-serif'] } } }, plugins:[] };
export default config;