import { render, screen } from "@testing-library/react";
import UserCard from "@/components/UserCard";
import { getUser } from "@/api/users.api";

// 1️⃣ Auto-mock the API module
jest.mock("@/api/users.api", () => ({
  getUser: jest.fn(),
}));


describe("UsersCard", () => {
  test("displays API user", async () => {
    (getUser as jest.Mock).mockResolvedValue({ name: "Jack Sparrow" });

    render(<UserCard />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();

    expect(await screen.findByTestId("username")).toHaveTextContent(
      "Jack Sparrow"
    );
  });
});
