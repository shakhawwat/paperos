import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "@/app/page";

describe("Home", () => {
  it("identifies the product and its current phase", () => {
    render(<Home />);

    expect(screen.getByRole("heading", { name: "PaperOS" })).toBeInTheDocument();
    expect(screen.getByText("AI Research Workspace")).toBeInTheDocument();
    expect(screen.getByText("Foundation phase")).toBeInTheDocument();
  });
});
