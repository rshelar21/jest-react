import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Login from "../components/Login";

describe("Login", () => {
  test("render login form", () => {
    render(<Login />);
    expect(screen.getByTestId("form")).toBeInTheDocument();
  });

  test("inputs and buttons in dom", () => {
    render(<Login />);
    const emailInput = screen.getAllByPlaceholderText("Email")[0];
    const passwordInput = screen.getByPlaceholderText("Password");
    const loginButon = screen.getByText("Login");

    expect(emailInput).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();
    expect(loginButon).toBeInTheDocument();
  });

  test("user can type in email and password", () => {
    render(<Login />);
    const emailInput = screen.getAllByPlaceholderText("Email")[0];
    const passwordInput = screen.getByPlaceholderText("Password");

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.change(passwordInput, { target: { value: "secret" } });

    expect(emailInput).toHaveValue("test@example.com");
    expect(passwordInput).toHaveValue("secret");
  });

  test("inputs and buttons in dom", () => {
    render(<Login />);
    const logSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    const emailInput = screen.getAllByPlaceholderText("Email")[0];
    const passwordInput = screen.getByPlaceholderText("Password");

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.change(passwordInput, { target: { value: "secret" } });

    fireEvent.submit(screen.getByTestId("form"));

    expect(logSpy).toHaveBeenCalledTimes(1);

    logSpy.mockRestore();
  });
});
