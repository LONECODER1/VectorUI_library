import React, { useState, forwardRef } from "react";
import { AvatarCardProps } from "./types/index";
import "./styles/AvatarCard.css";

export const AvatarCard = forwardRef<HTMLDivElement, AvatarCardProps>(
  (
    {
      name = "Aryan Sharma",
      role = "Frontend Developer",
      followers = 2400,
      following = 180,
      projects = 34,
      bio = "Building beautiful UIs one component at a time.",
      avatar = "",
      accent = "#6366f1",
      bg = "#0f172a",
      radius = "20px",
      className = "",
      ...props
    },
    ref
  ) => {
    const [followed, setFollowed] = useState(false);

    const alpha = (hex: string, op: number) => {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `rgba(${r},${g},${b},${op})`;
    };

    const initials = name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    const stats = [
      { label: "Followers", value: followed ? followers + 1 : followers },
      { label: "Following", value: following },
      { label: "Projects",  value: projects },
    ];

    const nameId = `vui-avatar-name-${name.replace(/\s+/g, "-").toLowerCase()}`;

    return (
      <div
        ref={ref}
        className={`vui-avatar-card ${className}`}
        style={{
          background: bg,
          borderRadius: radius,
        }}
        role="article"
        aria-labelledby={nameId}
        {...props}
      >
        {/* Top accent bar */}
        <div
          className="vui-avatar-card__accent-bar"
          style={{
            background: `linear-gradient(90deg, ${accent}, ${alpha(accent, 0.3)})`,
          }}
          aria-hidden="true"
        />

        {/* Avatar */}
        <div className="vui-avatar-card__profile">
          <div
            className="vui-avatar-card__avatar"
            style={{
              background: avatar
                ? `url(${avatar}) center/cover`
                : `linear-gradient(135deg, ${accent}, ${alpha(accent, 0.5)})`,
              border: `3px solid ${alpha(accent, 0.4)}`,
            }}
            role="img"
            aria-label={`${name}'s Avatar`}
          >
            {!avatar && initials}
          </div>

          <div id={nameId} className="vui-avatar-card__name">
            {name}
          </div>
          <div
            className="vui-avatar-card__role"
            style={{
              color: accent,
              background: alpha(accent, 0.12),
              border: `1px solid ${alpha(accent, 0.3)}`,
            }}
          >
            {role}
          </div>
        </div>

        {/* Bio */}
        <p className="vui-avatar-card__bio">{bio}</p>

        {/* Stats */}
        <div className="vui-avatar-card__stats" aria-label="User Statistics">
          {stats.map((s) => (
            <div key={s.label} className="vui-avatar-card__stat-item">
              <div className="vui-avatar-card__stat-value">
                {s.value >= 1000 ? (s.value / 1000).toFixed(1) + "k" : s.value}
              </div>
              <div className="vui-avatar-card__stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Follow Button */}
        <button
          className="vui-avatar-card__follow-btn"
          onClick={() => setFollowed(!followed)}
          style={{
            backgroundColor: followed ? "transparent" : accent,
            color: followed ? accent : "#ffffff",
            border: `1.5px solid ${accent}`,
          }}
          aria-label={followed ? `Unfollow ${name}` : `Follow ${name}`}
        >
          {followed ? "Following" : "Follow"}
        </button>
      </div>
    );
  }
);

AvatarCard.displayName = "AvatarCard";