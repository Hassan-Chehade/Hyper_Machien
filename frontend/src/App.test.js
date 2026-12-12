import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("axios", () => ({
  get: () => Promise.resolve({ data: [] }),
  post: jest.fn(),
  interceptors: { request: { use: jest.fn() } },
}));

test("renders the home page", async () => {
  render(<App />);
  expect(await screen.findByText(/popular category/i)).toBeInTheDocument();
});
