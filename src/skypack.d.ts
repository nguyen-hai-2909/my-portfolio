// App.tsx loads GSAP at runtime via dynamic import() from Skypack instead of
// an npm dependency; declare the specifier so `tsc` can type-check the rest
// of the file without needing real type definitions for it.
declare module 'https://cdn.skypack.dev/*' {
  const mod: any;
  export = mod;
}
