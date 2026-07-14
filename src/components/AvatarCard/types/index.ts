import React from "react";

export interface AvatarCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: string;
  role?: string;
  followers?: number;
  following?: number;
  projects?: number;
  bio?: string;
  avatar?: string;
  accent?: string;
  bg?: string;
  radius?: string;
}
