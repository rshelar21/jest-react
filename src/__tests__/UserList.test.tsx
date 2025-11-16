import { render, screen } from "@testing-library/react";
import UserList from "@/components/UserList";
import axios from "axios";

// 1️⃣ Auto mock axios
jest.mock("axios");

describe("UserList", () => {
  test("renders users fetched via axios", async () => {
    const mockUsers = [
      { id: 1, name: "Jack" },
      { id: 2, name: "Will" },
    ];

    // 2️⃣ Mock axios.get response
    (axios.get as jest.Mock).mockResolvedValue({ data: mockUsers });

    render(<UserList />);

    // 3️⃣ Loading state
    expect(screen.getByText("Loading...")).toBeInTheDocument();

    // 4️⃣ Wait for users
    const items = await screen.findAllByTestId("user");
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent("Jack");
    expect(items[1]).toHaveTextContent("Will");
  });
});
