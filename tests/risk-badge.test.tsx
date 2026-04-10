import { render, screen } from "@testing-library/react";
import { RiskBadge } from "@/components/ui/risk-badge";

describe("RiskBadge", () => {
  it("renders risk level", () => {
    render(<RiskBadge level="High" />);
    expect(screen.getByText("High")).toBeInTheDocument();
  });
});
