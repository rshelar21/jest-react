// eslint-disable-next-line @typescript-eslint/no-unsafe-member-access

import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Button } from "../components/Button";

test("renders label", () => {
  const handleClick = jest.fn();
  render(<Button label="Click Me" onClick={handleClick} />);

  expect(screen.getByText("Click Me")).toBeInTheDocument();
});

test("calls onClick when clicked", () => {
  const handleClick = jest.fn();

  render(<Button label="Click" onClick={handleClick} />);

  fireEvent.click(screen.getByText("Click"));

  expect(handleClick).toHaveBeenCalledTimes(1);
});
