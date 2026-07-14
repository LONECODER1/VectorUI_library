import React from "react";

export interface SliderImage {
  src: string;
  tag?: string;
  title: string;
  description: string;
}

export interface BackgoundImageSliderProps extends React.HTMLAttributes<HTMLDivElement> {
  images?: SliderImage[];
  width?: string;
  height?: string;
  accent?: string;
  radius?: string;
  showDots?: boolean;
  autoPlay?: boolean;
  autoPlayInterval?: number;
}
