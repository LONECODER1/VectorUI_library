import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { AvatarCard } from "../AvatarCard";

describe("AvatarCard Component", () => {
  it("renders with default props", () => {
    render(<AvatarCard />);
    expect(screen.getByText("Aryan Sharma")).toBeInTheDocument();
    expect(screen.getByText("Frontend Developer")).toBeInTheDocument();
    expect(screen.getByText("Building beautiful UIs one component at a time.")).toBeInTheDocument();
    expect(screen.getByText("2.4k")).toBeInTheDocument();
  });

  it("handles follow state changes", () => {
    render(<AvatarCard followers={100} />);
    const followButton = screen.getByRole("button", { name: /Follow/i });
    expect(followButton).toBeInTheDocument();
    
    // Click follow
    fireEvent.click(followButton);
    expect(screen.getByRole("button", { name: /Following|Unfollow/i })).toBeInTheDocument();
    expect(screen.getByText("101")).toBeInTheDocument(); // 100 + 1

    // Click unfollow
    fireEvent.click(followButton);
    expect(screen.getByRole("button", { name: /Follow/i })).toBeInTheDocument();
    expect(screen.getByText("100")).toBeInTheDocument();
  });
});
