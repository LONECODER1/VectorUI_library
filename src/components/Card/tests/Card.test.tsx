import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Card } from "../Card";

describe("Card Component", () => {
  it("renders with default props", () => {
    render(<Card />);
    expect(screen.getByText("Performance")).toBeInTheDocument();
    expect(screen.getByText("Real-time metrics with live dashboard updates every second.")).toBeInTheDocument();
    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  it("renders with custom title, description, and tag", () => {
    render(
      <Card
        title="Custom Title"
        description="Custom Description"
        tag="Pending"
      />
    );
    expect(screen.getByText("Custom Title")).toBeInTheDocument();
    expect(screen.getByText("Custom Description")).toBeInTheDocument();
    expect(screen.getByText("Pending")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<Card onClick={handleClick} />);
    const cardElement = screen.getByText("Performance").closest(".vui-card");
    expect(cardElement).toBeInTheDocument();
    if (cardElement) {
      fireEvent.click(cardElement);
    }
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
