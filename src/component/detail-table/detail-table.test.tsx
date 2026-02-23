import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import DetailTable from "./detail-table";
import type { RuleLog } from "../../store/code-converter/code-converter.entity";

const mockDetail: RuleLog[] = [
  { ruleName: "Perform", description: "Loop", line: 10 },
  { ruleName: "Add", description: "Addition" }
];

describe("DetailTable", () => {
  it("renders rows when open", () => {
    render(<DetailTable detail={mockDetail} open onToggle={() => {}} />);
    expect(screen.getByText("Detalle de reglas")).toBeInTheDocument();
    expect(screen.getByText("Perform")).toBeInTheDocument();
    expect(screen.getByText("Add")).toBeInTheDocument();
  });

  it("toggles content visibility", () => {
    const onToggle = jest.fn();
    render(<DetailTable detail={mockDetail} open={false} onToggle={onToggle} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onToggle).toHaveBeenCalled();
  });
});
