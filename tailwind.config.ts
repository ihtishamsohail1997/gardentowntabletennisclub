import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { navy:'#0A1128', panel:'#121E3D', cyan:'#00E5FF', crimson:'#E63946' }, fontFamily:{ sans:['Inter','Arial','sans-serif'] } } }, plugins:[] };
export default config;