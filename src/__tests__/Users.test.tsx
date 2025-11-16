import React from "react";
import { render, screen } from "@testing-library/react";
import Users from "@/components/Users";

describe("Users", () => {
  beforeEach(() => {
    // Clean mocks before each test
    jest.clearAllMocks();
  });

  test("fetches and displays user data", async () => {
    const mockUser = { name: "Jack Sparrow" };
    (globalThis as any).fetch = jest.fn();
    jest.spyOn(globalThis, "fetch").mockResolvedValue({
      json: () => Promise.resolve(mockUser),
    } as any);

    render(<Users />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();

    // wait for state update
    expect(await screen.findByTestId("username")).toHaveTextContent(
      "Jack Sparrow"
    );
  });
});
