import { render, screen } from "@testing-library/react";
import App from "./App";

beforeAll(() => {
  // jsdom has no IntersectionObserver, which scroll-triggered animations use
  global.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  window.scrollTo = () => {};
});

test("renders the landing page hero and every main section", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { level: 1, name: /Pilates Studio at your/i })
  ).toBeInTheDocument();

  ["demo", "features", "pricing", "faq"].forEach((id) => {
    expect(document.getElementById(id)).toBeInTheDocument();
  });
});
