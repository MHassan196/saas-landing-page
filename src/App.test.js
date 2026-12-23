import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the landing page hero and every main section", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { level: 1, name: /Pilates Studio at your Fingertips/i })
  ).toBeInTheDocument();

  ["demo", "features", "pricing", "faq"].forEach((id) => {
    expect(document.getElementById(id)).toBeInTheDocument();
  });
});
