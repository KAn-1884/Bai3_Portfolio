import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    // Dòng này rất quan trọng, nó bảo Tailwind quét hết file trong thư mục src
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // ...các config khác
    },
  },
  plugins: [],
};
export default config;
