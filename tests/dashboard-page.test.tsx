import { render, screen } from "@testing-library/react";
import DashboardPage from "@/app/dashboard/page";

describe("DashboardPage", () => {
  it("renders dashboard title", async () => {
    const ui = await DashboardPage();
    render(ui);

    expect(
      screen.getByText("Banking Transaction & Fraud Detection Dashboard"),
    ).toBeInTheDocument();
  });
});
