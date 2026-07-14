import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import "@testing-library/jest-dom";
import { BackgoundImageSlider } from "../BackgoundImageSlider";

const mockImages = [
  { src: "img1.jpg", title: "Title 1", description: "Desc 1", tag: "Tag 1" },
  { src: "img2.jpg", title: "Title 2", description: "Desc 2", tag: "Tag 2" },
];

describe("BackgoundImageSlider Component", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("renders with default values and active image", () => {
    render(<BackgoundImageSlider images={mockImages} />);
    expect(screen.getByText("Title 1")).toBeInTheDocument();
    expect(screen.getByText("Desc 1")).toBeInTheDocument();
    expect(screen.getByText("Tag 1")).toBeInTheDocument();
  });

  it("navigates forward and backward with arrow buttons", () => {
    const { container } = render(<BackgoundImageSlider images={mockImages} />);
    
    const nextBtn = container.querySelector(".vui-image-slider__btn--next");
    const prevBtn = container.querySelector(".vui-image-slider__btn--prev");
    
    expect(nextBtn).toBeInTheDocument();
    expect(prevBtn).toBeInTheDocument();

    if (nextBtn) {
      fireEvent.click(nextBtn);
      // Wait for animation timeouts
      act(() => {
        jest.advanceTimersByTime(400);
      });
      expect(screen.getByText("Title 2")).toBeInTheDocument();
    }

    if (prevBtn) {
      fireEvent.click(prevBtn);
      act(() => {
        jest.advanceTimersByTime(400);
      });
      expect(screen.getByText("Title 1")).toBeInTheDocument();
    }
  });

  it("auto-plays when autoPlay is enabled", () => {
    render(<BackgoundImageSlider images={mockImages} autoPlay={true} autoPlayInterval={1000} />);
    expect(screen.getByText("Title 1")).toBeInTheDocument();
    
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    
    expect(screen.getByText("Title 2")).toBeInTheDocument();
  });
});
