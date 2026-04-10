import { render, screen } from "@testing-library/react";
import { Pagination } from "@/components/ui/pagination";

describe("Pagination", () => {
  it("renders page indicators and links", () => {
    render(<Pagination page={2} totalPages={5} basePath="/transactions" query={{ status: "all" }} />);

    expect(screen.getByText("Page 2 of 5")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Previous" })).toHaveAttribute(
      "href",
      "/transactions?status=all&page=1",
    );
  });
});
