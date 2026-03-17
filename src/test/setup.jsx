import "@testing-library/jest-dom";

Object.defineProperty(window, "matchMedia", {
  writable,
  valuequery => ({
    matches,
    media,
    onchange,
    addListener) => {},
    removeListener) => {},
    addEventListener) => {},
    removeEventListener) => {},
    dispatchEvent) => {},
  }),
});



