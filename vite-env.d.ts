/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GEMINI_API_KEY: string;
  // ഇങ്ങനെ വേണമെങ്കിൽ മറ്റും ചേർക്കാം
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
