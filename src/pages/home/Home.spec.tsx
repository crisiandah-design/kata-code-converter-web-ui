import React from "react";
import { render, screen } from "@testing-library/react";
import Home from "./Home";

describe("Home", () => {
  it("renders welcome copy", () => {
    render(<Home />);
    expect(screen.getByText(/Bienvenido/i)).toBeInTheDocument();
  });
});
