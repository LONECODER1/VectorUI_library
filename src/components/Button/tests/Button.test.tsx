import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Button } from "../Button";
import { Star } from "lucide-react";

describe("Button Component", () => {
  it("renders with default props", () => {
    render(<Button>Click me</Button>);
    const button = screen.getByRole("button", { name: /click me/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("vui-btn", "vui-btn--primary", "vui-btn--md");
  });

  it("applies variant and size classes", () => {
    render(
      <Button variant="secondary" size="lg">
        Large Secondary
      </Button>
    );
    const button = screen.getByRole("button", { name: /large secondary/i });
    expect(button).toHaveClass("vui-btn--secondary", "vui-btn--lg");
  });

  it("calls onClick handler when clicked", () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Clickable</Button>);
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("is disabled when disabled prop is true", () => {
    const handleClick = jest.fn();
    render(<Button disabled onClick={handleClick}>Disabled</Button>);
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
    expect(button).toHaveClass("vui-btn--disabled");
    fireEvent.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("shows loading state and is disabled", () => {
    const handleClick = jest.fn();
    render(<Button loading onClick={handleClick}>Loading</Button>);
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
    expect(button).toHaveClass("vui-btn--disabled");

    // Lucide loader icon should be present, so checking for the spinner class
    // Wait, the children shouldn't be rendered if we only render icon? No, we render children too.
    // The spinner SVG should be present.
    expect(document.querySelector(".vui-btn__spinner")).toBeInTheDocument();
  });

  it("renders with left icon", () => {
    render(<Button leftIcon={Star}>With Left Icon</Button>);
    const button = screen.getByRole("button");
    // Since lucide-react renders an SVG, we check if SVG is inside button
    const svg = button.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });
});
