var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  AnimatedButton: () => AnimatedButton,
  AnimatedForm: () => AnimatedForm,
  AvatarCard: () => AvatarCard,
  Button: () => Button,
  Card: () => Card,
  Charts: () => Charts,
  ColorPicker: () => ColorPicker,
  EcommerceCard: () => EcommerceCard,
  FileUpload: () => FileUpload,
  Footer: () => Footer,
  ImageCard: () => ImageCard,
  ImageSlider: () => ImageSlider,
  InvoiceCard: () => InvoiceCard,
  Loader: () => Loader,
  Navbar: () => Navbar,
  NotificationToast: () => NotificationToast,
  OTPInput: () => OTPInput,
  PageLoader: () => PageLoader,
  PricingCard: () => PricingCard,
  ProgressBar: () => ProgressBar,
  RatingStars: () => RatingStars,
  ReviewCard: () => ReviewCard,
  Sidebar: () => Sidebar,
  StatCard: () => StatCard
});
module.exports = __toCommonJS(index_exports);

// src/components/AnimatedButton/AnimatedButton.tsx
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
var AnimatedButton = ({
  text = "Click Me!",
  bg = "#7c3aed",
  color = "white",
  size = "md",
  width = "auto",
  radius = "12px",
  border = "none",
  weight = "600",
  shadow = "0 4px 14px rgba(124,58,237,0.4)",
  onClick
}) => {
  const sizes = { sm: "8px 16px", md: "12px 24px", lg: "16px 32px" };
  const [hovered, setHovered] = (0, import_react.useState)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      onClick,
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      style: {
        background: hovered ? "#6b21a8" : bg,
        color,
        padding: sizes[size],
        width,
        border,
        borderRadius: radius,
        cursor: "pointer",
        fontWeight: weight,
        fontSize: "15px",
        boxShadow: shadow,
        transform: hovered ? "scale(1.05)" : "scale(1)",
        transition: "transform 0.2s ease, background 0.2s ease",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui, sans-serif",
        letterSpacing: "0.02em"
      },
      children: text
    }
  );
};

// src/components/AnimatedForm/AnimatedForm.tsx
var import_react2 = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
var AnimatedForm = ({
  title = "Contact Us",
  description = "We'll get back to you shortly",
  submitText = "Send Message",
  accent = "#6366f1",
  bg = "#0f172a",
  onSubmit = (data) => {
  }
}) => {
  const [name, setName] = (0, import_react2.useState)("");
  const [email, setEmail] = (0, import_react2.useState)("");
  const [message, setMessage] = (0, import_react2.useState)("");
  const [hovered, setHovered] = (0, import_react2.useState)(false);
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return "rgba(" + r + "," + g + "," + b + "," + op + ")";
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "div",
    {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      style: {
        background: bg,
        borderRadius: "20px",
        padding: "28px",
        width: "400px",
        border: "1px solid " + (hovered ? alpha(accent, 0.3) : "rgba(255,255,255,0.07)"),
        fontFamily: "system-ui,sans-serif",
        transition: "transform 0.25s, box-shadow 0.25s",
        transform: hovered ? "translateY(-4px)" : "translateY(0px)",
        boxShadow: hovered ? "0 16px 40px rgba(0,0,0,0.5)" : "0 4px 20px rgba(0,0,0,0.3)"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { style: { fontSize: "20px", fontWeight: "700", color: "#fff", margin: "0 0 8px" }, children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: { fontSize: "14px", color: "rgba(255,255,255,0.45)", margin: "0 0 24px" }, children: description }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "input",
          {
            type: "text",
            placeholder: "Your Name",
            value: name,
            onChange: (e) => setName(e.target.value),
            style: {
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "#1e293b",
              color: "#fff",
              fontSize: "14px",
              marginBottom: "16px",
              outline: "none",
              transition: "border-color 0.2s",
              fontFamily: "inherit"
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "input",
          {
            type: "email",
            placeholder: "Your Email",
            value: email,
            onChange: (e) => setEmail(e.target.value),
            style: {
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "#1e293b",
              color: "#fff",
              fontSize: "14px",
              marginBottom: "16px",
              outline: "none",
              transition: "border-color 0.2s",
              fontFamily: "inherit"
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "textarea",
          {
            placeholder: "Your Message",
            value: message,
            onChange: (e) => setMessage(e.target.value),
            style: {
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "#1e293b",
              color: "#fff",
              fontSize: "14px",
              marginBottom: "24px",
              outline: "none",
              transition: "border-color 0.2s",
              fontFamily: "inherit",
              minHeight: "120px",
              resize: "vertical"
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            onClick: () => onSubmit({ name, email, message }),
            style: {
              width: "100%",
              padding: "13px",
              borderRadius: "12px",
              border: "none",
              background: "linear-gradient(135deg, " + accent + ", " + alpha(accent, 0.7) + ")",
              color: "#fff",
              fontSize: "14px",
              fontWeight: "700",
              cursor: "pointer",
              fontFamily: "inherit"
            },
            children: submitText
          }
        )
      ]
    }
  );
};

// src/components/AvatarCard/AvatarCard.tsx
var import_react3 = require("react");
var import_jsx_runtime3 = require("react/jsx-runtime");
var AvatarCard = (0, import_react3.forwardRef)(
  ({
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
  }, ref) => {
    const [followed, setFollowed] = (0, import_react3.useState)(false);
    const alpha = (hex, op) => {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `rgba(${r},${g},${b},${op})`;
    };
    const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
    const stats = [
      { label: "Followers", value: followed ? followers + 1 : followers },
      { label: "Following", value: following },
      { label: "Projects", value: projects }
    ];
    const nameId = `vui-avatar-name-${name.replace(/\s+/g, "-").toLowerCase()}`;
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "div",
      {
        ref,
        className: `vui-avatar-card ${className}`,
        style: {
          background: bg,
          borderRadius: radius
        },
        role: "article",
        "aria-labelledby": nameId,
        ...props,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "div",
            {
              className: "vui-avatar-card__accent-bar",
              style: {
                background: `linear-gradient(90deg, ${accent}, ${alpha(accent, 0.3)})`
              },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "vui-avatar-card__profile", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "div",
              {
                className: "vui-avatar-card__avatar",
                style: {
                  background: avatar ? `url(${avatar}) center/cover` : `linear-gradient(135deg, ${accent}, ${alpha(accent, 0.5)})`,
                  border: `3px solid ${alpha(accent, 0.4)}`
                },
                role: "img",
                "aria-label": `${name}'s Avatar`,
                children: !avatar && initials
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { id: nameId, className: "vui-avatar-card__name", children: name }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "div",
              {
                className: "vui-avatar-card__role",
                style: {
                  color: accent,
                  background: alpha(accent, 0.12),
                  border: `1px solid ${alpha(accent, 0.3)}`
                },
                children: role
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "vui-avatar-card__bio", children: bio }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "vui-avatar-card__stats", "aria-label": "User Statistics", children: stats.map((s) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "vui-avatar-card__stat-item", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "vui-avatar-card__stat-value", children: s.value >= 1e3 ? (s.value / 1e3).toFixed(1) + "k" : s.value }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "vui-avatar-card__stat-label", children: s.label })
          ] }, s.label)) }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              className: "vui-avatar-card__follow-btn",
              onClick: () => setFollowed(!followed),
              style: {
                backgroundColor: followed ? "transparent" : accent,
                color: followed ? accent : "#ffffff",
                border: `1.5px solid ${accent}`
              },
              "aria-label": followed ? `Unfollow ${name}` : `Follow ${name}`,
              children: followed ? "Following" : "Follow"
            }
          )
        ]
      }
    );
  }
);
AvatarCard.displayName = "AvatarCard";

// src/components/Button/Button.tsx
var import_react4 = require("react");
var import_lucide_react = require("lucide-react");
var import_jsx_runtime4 = require("react/jsx-runtime");
var Button = (0, import_react4.forwardRef)(
  ({
    children,
    variant = "primary",
    size = "md",
    loading = false,
    disabled = false,
    leftIcon: LeftIcon,
    rightIcon: RightIcon,
    className = "",
    ...props
  }, ref) => {
    const baseClass = "vui-btn";
    const variantClass = `vui-btn--${variant}`;
    const sizeClass = `vui-btn--${size}`;
    const disabledClass = disabled || loading ? "vui-btn--disabled" : "";
    const combinedClasses = [
      baseClass,
      variantClass,
      sizeClass,
      disabledClass,
      className
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
      "button",
      {
        ref,
        className: combinedClasses,
        disabled: disabled || loading,
        "aria-busy": loading,
        "aria-live": "polite",
        ...props,
        children: [
          loading && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react.Loader2, { className: "vui-btn__spinner", size: 16, "aria-hidden": "true" }),
          !loading && LeftIcon && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(LeftIcon, { size: 16, "aria-hidden": "true" }),
          children && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children }),
          !loading && RightIcon && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(RightIcon, { size: 16, "aria-hidden": "true" })
        ]
      }
    );
  }
);
Button.displayName = "Button";

// src/components/Card/Card.tsx
var import_react5 = require("react");
var import_jsx_runtime5 = require("react/jsx-runtime");
var Card = (0, import_react5.forwardRef)(
  ({
    title = "Performance",
    description = "Real-time metrics with live dashboard updates every second.",
    icon = "\u26A1",
    tag = "Active",
    variant = "default",
    onClick,
    className = "",
    ...props
  }, ref) => {
    const isClickable = !!onClick;
    const baseClass = "vui-card";
    const variantClass = `vui-card--${variant}`;
    const clickableClass = isClickable ? "vui-card--clickable" : "";
    const combinedClasses = [
      baseClass,
      variantClass,
      clickableClass,
      className
    ].filter(Boolean).join(" ");
    const titleId = title ? `vui-card-title-${title.replace(/\s+/g, "-").toLowerCase()}` : void 0;
    const handleKeyDown = (e) => {
      if (onClick && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        onClick(e);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      "div",
      {
        ref,
        className: combinedClasses,
        onClick,
        onKeyDown: isClickable ? handleKeyDown : void 0,
        role: isClickable ? "button" : "article",
        tabIndex: isClickable ? 0 : void 0,
        "aria-labelledby": titleId,
        ...props,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "vui-card__accent" }),
          icon && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "vui-card__icon-container", "aria-hidden": "true", children: icon }),
          title && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h3", { id: titleId, className: "vui-card__title", children: title }),
          description && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "vui-card__description", children: description }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "vui-card__footer", children: [
            tag && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "vui-card__tag", children: tag }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "vui-card__arrow", "aria-hidden": "true", children: "\u2192" })
          ] })
        ]
      }
    );
  }
);
Card.displayName = "Card";

// src/components/Charts/Charts.tsx
var import_react6 = require("react");
var import_jsx_runtime6 = require("react/jsx-runtime");
var Charts = ({
  type = "bar",
  data = [
    { label: "Jan", value: 40 },
    { label: "Feb", value: 70 },
    { label: "Mar", value: 55 },
    { label: "Apr", value: 90 },
    { label: "May", value: 65 },
    { label: "Jun", value: 80 },
    { label: "Jul", value: 100 },
    { label: "Aug", value: 30 }
  ],
  title = "Monthly Stats",
  accent = "#6366f1",
  bg = "#0f172a",
  radius = "16px",
  showGrid = true,
  showValues = true
}) => {
  const [hovered, setHovered] = (0, import_react6.useState)(null);
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${op})`;
  };
  const max = Math.max(...data.map((d) => d.value));
  const min = Math.min(...data.map((d) => d.value));
  const W = 320;
  const H = 160;
  const padL = 28;
  const padR = 12;
  const padT = 16;
  const padB = 28;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;
  const getX = (i) => padL + i / (data.length - 1) * chartW;
  const getY = (v) => padT + chartH - (v - min) / (max - min || 1) * chartH;
  const points = data.map((d, i) => `${getX(i)},${getY(d.value)}`).join(" ");
  const areaPoints = `${padL},${padT + chartH} ` + points + ` ${getX(data.length - 1)},${padT + chartH}`;
  const gridLines = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
    y: padT + chartH * (1 - t),
    val: Math.round(min + t * (max - min))
  }));
  const BarChart = () => {
    const barW = Math.min(28, chartW / data.length * 0.55);
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("svg", { width: "100%", viewBox: `0 0 ${W} ${H}`, children: [
      showGrid && gridLines.map((g, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "line",
          {
            x1: padL,
            y1: g.y,
            x2: W - padR,
            y2: g.y,
            stroke: "rgba(255,255,255,0.05)",
            strokeWidth: "1"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "text",
          {
            x: padL - 4,
            y: g.y + 4,
            textAnchor: "end",
            fill: "rgba(255,255,255,0.25)",
            fontSize: "9",
            children: g.val
          }
        )
      ] }, i)),
      data.map((d, i) => {
        const x = padL + i / data.length * chartW + (chartW / data.length - barW) / 2;
        const barH = (d.value - min) / (max - min || 1) * chartH;
        const y = padT + chartH - barH;
        const isH = hovered === i;
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { onMouseEnter: () => setHovered(i), onMouseLeave: () => setHovered(null), children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "rect",
            {
              x,
              y: padT,
              width: barW,
              height: chartH,
              fill: "transparent",
              rx: "4"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "rect",
            {
              x,
              y,
              width: barW,
              height: barH,
              fill: isH ? accent : alpha(accent, 0.55),
              rx: "4",
              style: { transition: "fill 0.15s" }
            }
          ),
          showValues && isH && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "text",
            {
              x: x + barW / 2,
              y: y - 5,
              textAnchor: "middle",
              fill: "#fff",
              fontSize: "9",
              fontWeight: "700",
              children: d.value
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "text",
            {
              x: x + barW / 2,
              y: H - 6,
              textAnchor: "middle",
              fill: "rgba(255,255,255,0.3)",
              fontSize: "9",
              children: d.label
            }
          )
        ] }, i);
      })
    ] });
  };
  const LineChart = () => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("svg", { width: "100%", viewBox: `0 0 ${W} ${H}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("linearGradient", { id: "lg", x1: "0", y1: "0", x2: "0", y2: "1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "0%", stopColor: accent, stopOpacity: "0.3" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "100%", stopColor: accent, stopOpacity: "0" })
    ] }) }),
    showGrid && gridLines.map((g, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "line",
        {
          x1: padL,
          y1: g.y,
          x2: W - padR,
          y2: g.y,
          stroke: "rgba(255,255,255,0.05)",
          strokeWidth: "1"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "text",
        {
          x: padL - 4,
          y: g.y + 4,
          textAnchor: "end",
          fill: "rgba(255,255,255,0.25)",
          fontSize: "9",
          children: g.val
        }
      )
    ] }, i)),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("polygon", { points: areaPoints, fill: "url(#lg)" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      "polyline",
      {
        points,
        fill: "none",
        stroke: accent,
        strokeWidth: "2",
        strokeLinejoin: "round",
        strokeLinecap: "round"
      }
    ),
    data.map((d, i) => {
      const isH = hovered === i;
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { onMouseEnter: () => setHovered(i), onMouseLeave: () => setHovered(null), children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("circle", { cx: getX(i), cy: getY(d.value), r: "10", fill: "transparent" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "circle",
          {
            cx: getX(i),
            cy: getY(d.value),
            r: isH ? 5 : 3,
            fill: isH ? "#fff" : accent,
            stroke: accent,
            strokeWidth: "2",
            style: { transition: "all 0.15s" }
          }
        ),
        showValues && isH && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "text",
          {
            x: getX(i),
            y: getY(d.value) - 10,
            textAnchor: "middle",
            fill: "#fff",
            fontSize: "9",
            fontWeight: "700",
            children: d.value
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "text",
          {
            x: getX(i),
            y: H - 6,
            textAnchor: "middle",
            fill: "rgba(255,255,255,0.3)",
            fontSize: "9",
            children: d.label
          }
        )
      ] }, i);
    })
  ] });
  const PieChart = () => {
    const cx = W / 2, cy = H / 2 - 4, r = Math.min(H, W) / 2 - 24;
    const total = data.reduce((s, d) => s + d.value, 0);
    const colors = [
      accent,
      alpha(accent, 0.75),
      alpha(accent, 0.55),
      alpha(accent, 0.4),
      alpha(accent, 0.3),
      alpha(accent, 0.2),
      alpha(accent, 0.12)
    ];
    let startAngle = -Math.PI / 2;
    const slices = data.map((d, i) => {
      const angle = d.value / total * 2 * Math.PI;
      const x1 = cx + r * Math.cos(startAngle);
      const y1 = cy + r * Math.sin(startAngle);
      const x2 = cx + r * Math.cos(startAngle + angle);
      const y2 = cy + r * Math.sin(startAngle + angle);
      const lx = cx + (r + 14) * Math.cos(startAngle + angle / 2);
      const ly = cy + (r + 14) * Math.sin(startAngle + angle / 2);
      const large = angle > Math.PI ? 1 : 0;
      const path = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
      const slice = { path, color: colors[i % colors.length], d, angle, lx, ly, i };
      startAngle += angle;
      return slice;
    });
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("svg", { width: "100%", viewBox: `0 0 ${W} ${H}`, children: [
      slices.map((s) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("g", { onMouseEnter: () => setHovered(s.i), onMouseLeave: () => setHovered(null), children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "path",
        {
          d: s.path,
          fill: s.color,
          stroke: bg,
          strokeWidth: "2",
          transform: hovered === s.i ? `translate(${Math.cos(s.angle / 2 - Math.PI / 2) * 4}, ${Math.sin(s.angle / 2 - Math.PI / 2) * 4})` : "",
          style: { transition: "transform 0.15s", cursor: "pointer" }
        }
      ) }, s.i)),
      hovered !== null && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "text",
          {
            x: cx,
            y: cy - 8,
            textAnchor: "middle",
            fill: "#fff",
            fontSize: "16",
            fontWeight: "800",
            children: data[hovered]?.value
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "text",
          {
            x: cx,
            y: cy + 10,
            textAnchor: "middle",
            fill: "rgba(255,255,255,0.4)",
            fontSize: "9",
            children: data[hovered]?.label
          }
        )
      ] }),
      hovered === null && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "text",
        {
          x: cx,
          y: cy + 5,
          textAnchor: "middle",
          fill: "rgba(255,255,255,0.2)",
          fontSize: "9",
          children: "Hover slice"
        }
      )
    ] });
  };
  const AreaChart = () => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("svg", { width: "100%", viewBox: `0 0 ${W} ${H}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("linearGradient", { id: "ag", x1: "0", y1: "0", x2: "0", y2: "1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "0%", stopColor: accent, stopOpacity: "0.5" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "100%", stopColor: accent, stopOpacity: "0.02" })
    ] }) }),
    showGrid && gridLines.map((g, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "line",
        {
          x1: padL,
          y1: g.y,
          x2: W - padR,
          y2: g.y,
          stroke: "rgba(255,255,255,0.05)",
          strokeWidth: "1"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "text",
        {
          x: padL - 4,
          y: g.y + 4,
          textAnchor: "end",
          fill: "rgba(255,255,255,0.25)",
          fontSize: "9",
          children: g.val
        }
      )
    ] }, i)),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("polygon", { points: areaPoints, fill: "url(#ag)" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      "polyline",
      {
        points,
        fill: "none",
        stroke: accent,
        strokeWidth: "1.5",
        strokeLinejoin: "round",
        strokeLinecap: "round"
      }
    ),
    data.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { onMouseEnter: () => setHovered(i), onMouseLeave: () => setHovered(null), children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: getX(i) - 12, y: padT, width: 24, height: chartH, fill: "transparent" }),
      hovered === i && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "line",
          {
            x1: getX(i),
            y1: padT,
            x2: getX(i),
            y2: padT + chartH,
            stroke: "rgba(255,255,255,0.1)",
            strokeWidth: "1",
            strokeDasharray: "3 3"
          }
        ),
        showValues && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "text",
          {
            x: getX(i),
            y: getY(d.value) - 10,
            textAnchor: "middle",
            fill: "#fff",
            fontSize: "9",
            fontWeight: "700",
            children: d.value
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "text",
        {
          x: getX(i),
          y: H - 6,
          textAnchor: "middle",
          fill: "rgba(255,255,255,0.3)",
          fontSize: "9",
          children: d.label
        }
      )
    ] }, i))
  ] });
  const renderChart = () => {
    if (type === "line") return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(LineChart, {});
    if (type === "pie") return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(PieChart, {});
    if (type === "area") return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(AreaChart, {});
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(BarChart, {});
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { style: {
    background: bg,
    borderRadius: radius,
    padding: "20px",
    fontFamily: "system-ui, sans-serif",
    border: "1px solid rgba(255,255,255,0.07)",
    width: "100%",
    maxWidth: "360px",
    boxSizing: "border-box"
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { style: { fontSize: "14px", fontWeight: "700", color: "#fff", margin: 0 }, children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { style: {
        fontSize: "10px",
        fontWeight: "700",
        padding: "3px 9px",
        borderRadius: "6px",
        background: alpha(accent, 0.12),
        color: accent,
        border: `1px solid ${alpha(accent, 0.25)}`,
        textTransform: "capitalize"
      }, children: type })
    ] }),
    renderChart()
  ] });
};

// src/components/ColorPicker/ColorPicker.tsx
var import_react7 = require("react");
var import_jsx_runtime7 = require("react/jsx-runtime");
var ColorPicker = ({
  defaultColor = "#6366f1",
  showOpacity = true,
  showEyedropper = true,
  showInput = true,
  accent = "#6366f1",
  bg = "#0f172a",
  radius = "16px",
  onChange = (color) => {
  },
  swatches = [
    "#6366f1",
    "#8b5cf6",
    "#a855f7",
    "#ec4899",
    "#f43f5e",
    "#ef4444",
    "#f97316",
    "#f59e0b",
    "#eab308",
    "#84cc16",
    "#22c55e",
    "#10b981",
    "#14b8a6",
    "#06b6d4",
    "#3b82f6",
    "#0ea5e9",
    "#64748b",
    "#94a3b8",
    "#ffffff",
    "#000000"
  ]
}) => {
  const [color, setColor] = (0, import_react7.useState)(defaultColor);
  const [hex, setHex] = (0, import_react7.useState)(defaultColor);
  const [opacity, setOpacity] = (0, import_react7.useState)(100);
  const [inputErr, setInputErr] = (0, import_react7.useState)(false);
  const [copied, setCopied] = (0, import_react7.useState)(false);
  const alpha = (hexVal, op) => {
    const r = parseInt(hexVal.slice(1, 3), 16);
    const g = parseInt(hexVal.slice(3, 5), 16);
    const b = parseInt(hexVal.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${op})`;
  };
  const isValidHex = (v) => /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(v);
  const applyColor = (val) => {
    if (!isValidHex(val)) {
      setInputErr(true);
      return;
    }
    setInputErr(false);
    setColor(val);
    setHex(val);
    onChange({ hex: val, opacity, rgba: alpha(val, opacity / 100) });
  };
  const pickSwatch = (val) => {
    setColor(val);
    setHex(val);
    setInputErr(false);
    onChange({ hex: val, opacity, rgba: alpha(val, opacity / 100) });
  };
  const handleOpacity = (v) => {
    setOpacity(v);
    onChange({ hex: color, opacity: v, rgba: alpha(color, v / 100) });
  };
  const copyHex = () => {
    navigator.clipboard?.writeText(hex).catch(() => {
    });
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  const hueGradient = "linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)";
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { style: {
    background: bg,
    borderRadius: radius,
    padding: "20px",
    width: "260px",
    fontFamily: "system-ui, sans-serif",
    border: "1px solid rgba(255,255,255,0.07)",
    boxShadow: "0 10px 40px rgba(0,0,0,0.4)"
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { style: {
      height: "52px",
      borderRadius: "12px",
      marginBottom: "16px",
      background: alpha(color, opacity / 100),
      border: "1px solid rgba(255,255,255,0.08)",
      position: "relative",
      overflow: "hidden"
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { style: {
        position: "absolute",
        inset: 0,
        zIndex: 0,
        backgroundImage: "linear-gradient(45deg,#555 25%,transparent 25%),linear-gradient(-45deg,#555 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#555 75%),linear-gradient(-45deg,transparent 75%,#555 75%)",
        backgroundSize: "10px 10px",
        backgroundPosition: "0 0,0 5px,5px -5px,-5px 0",
        opacity: 0.3
      } }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { style: { position: "absolute", inset: 0, background: alpha(color, opacity / 100) } })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { style: { position: "relative", marginBottom: "12px" }, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      "input",
      {
        type: "range",
        min: "0",
        max: "360",
        defaultValue: "240",
        onChange: (e) => {
          const h = e.target.value;
          const c = `hsl(${h},80%,60%)`;
          const el = document.createElement("div");
          el.style.color = c;
          document.body.appendChild(el);
          const rgb = getComputedStyle(el).color;
          document.body.removeChild(el);
          const [r, g, b] = rgb.match(/\d+/g).map(Number);
          const hex6 = "#" + [r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("");
          pickSwatch(hex6);
        },
        style: {
          width: "100%",
          height: "10px",
          borderRadius: "5px",
          appearance: "none",
          WebkitAppearance: "none",
          background: hueGradient,
          cursor: "pointer",
          outline: "none",
          border: "none"
        }
      }
    ) }),
    showOpacity && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { style: { marginBottom: "16px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        "input",
        {
          type: "range",
          min: "0",
          max: "100",
          value: opacity,
          onChange: (e) => handleOpacity(Number(e.target.value)),
          style: {
            width: "100%",
            height: "10px",
            borderRadius: "5px",
            appearance: "none",
            WebkitAppearance: "none",
            background: `linear-gradient(90deg, transparent, ${color})`,
            cursor: "pointer",
            outline: "none",
            border: "none"
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", marginTop: "4px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { style: { fontSize: "10px", color: "rgba(255,255,255,0.25)" }, children: "Opacity" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { style: { fontSize: "10px", color: "rgba(255,255,255,0.45)", fontWeight: "600" }, children: [
          opacity,
          "%"
        ] })
      ] })
    ] }),
    showInput && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { style: { display: "flex", gap: "8px", marginBottom: "16px", alignItems: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { style: {
        width: "32px",
        height: "32px",
        borderRadius: "8px",
        flexShrink: 0,
        background: color,
        border: "1px solid rgba(255,255,255,0.1)"
      } }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        "input",
        {
          value: hex,
          onChange: (e) => {
            setHex(e.target.value);
            setInputErr(false);
          },
          onBlur: (e) => applyColor(e.target.value),
          onKeyDown: (e) => e.key === "Enter" && applyColor(hex),
          placeholder: "#000000",
          style: {
            flex: 1,
            background: "rgba(255,255,255,0.05)",
            border: `1px solid ${inputErr ? "rgba(239,68,68,0.6)" : "rgba(255,255,255,0.1)"}`,
            borderRadius: "8px",
            padding: "7px 10px",
            fontSize: "12px",
            fontFamily: "monospace",
            color: inputErr ? "#f87171" : "#fff",
            outline: "none"
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        "button",
        {
          onClick: copyHex,
          title: "Copy hex",
          style: {
            width: "32px",
            height: "32px",
            borderRadius: "8px",
            flexShrink: 0,
            background: copied ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.05)",
            border: `1px solid ${copied ? "rgba(16,185,129,0.3)" : "rgba(255,255,255,0.1)"}`,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: copied ? "#34d399" : "rgba(255,255,255,0.4)",
            transition: "all 0.2s"
          },
          children: copied ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("polyline", { points: "20 6 9 17 4 12" }) }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" })
          ] })
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { style: { height: "1px", background: "rgba(255,255,255,0.06)", marginBottom: "14px" } }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { style: { display: "flex", flexWrap: "wrap", gap: "7px" }, children: swatches.map((s) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      "button",
      {
        onClick: () => pickSwatch(s),
        title: s,
        style: {
          width: "22px",
          height: "22px",
          borderRadius: "6px",
          background: s,
          border: `2px solid ${color === s ? "#fff" : "transparent"}`,
          cursor: "pointer",
          padding: 0,
          transition: "transform 0.15s, border-color 0.15s",
          outline: "none",
          boxShadow: s === "#ffffff" ? "inset 0 0 0 1px rgba(0,0,0,0.15)" : "none"
        },
        onMouseEnter: (e) => e.currentTarget.style.transform = "scale(1.2)",
        onMouseLeave: (e) => e.currentTarget.style.transform = "scale(1)"
      },
      s
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { style: {
      marginTop: "14px",
      padding: "8px 10px",
      borderRadius: "8px",
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.06)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { style: { fontSize: "10px", color: "rgba(255,255,255,0.25)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" }, children: "RGBA" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { style: { fontSize: "10px", fontFamily: "monospace", color: "rgba(255,255,255,0.5)" }, children: alpha(color, opacity / 100) })
    ] })
  ] });
};

// src/components/EcommerceCard/EcommerceCard.tsx
var import_react8 = require("react");
var import_jsx_runtime8 = require("react/jsx-runtime");
var EcommerceCard = ({
  image = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
  title = "Wireless Headphones",
  description = "Premium noise-cancelling headphones with 40 hours battery life.",
  price = 199,
  currency = "$",
  accent = "#6366f1",
  bg = "#0f172a",
  onAddToCart = () => {
  },
  onViewDetails = () => {
  }
}) => {
  const [hovered, setHovered] = (0, import_react8.useState)(false);
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return "rgba(" + r + "," + g + "," + b + "," + op + ")";
  };
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
    "div",
    {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      style: {
        background: bg,
        borderRadius: "20px",
        overflow: "hidden",
        width: "300px",
        border: "1px solid " + (hovered ? alpha(accent, 0.3) : "rgba(255,255,255,0.07)"),
        fontFamily: "system-ui,sans-serif",
        transition: "transform 0.25s, box-shadow 0.25s",
        transform: hovered ? "translateY(-4px)" : "translateY(0px)",
        boxShadow: hovered ? "0 16px 40px rgba(0,0,0,0.5)" : "0 4px 20px rgba(0,0,0,0.3)"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { style: { position: "relative", width: "100%", height: "200px", overflow: "hidden" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("img", { src: image, alt: title, style: { width: "100%", height: "100%", objectFit: "cover", transform: hovered ? "scale(1.05)" : "scale(1)", transition: "transform 0.4s ease" } }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { style: { position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)" } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { style: { padding: "18px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { style: { fontSize: "15px", fontWeight: "700", color: "#fff", margin: "0 0 8px", lineHeight: 1.4 }, children: title }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { style: { fontSize: "13px", color: "rgba(255,255,255,0.45)", lineHeight: 1.65, margin: "0 0 18px" }, children: description }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "18px" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { style: { fontSize: "24px", fontWeight: "800", color: "#fff" }, children: [
              currency,
              price
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                onClick: onAddToCart,
                style: { padding: "8px 16px", borderRadius: "12px", border: "none", background: accent, color: "#fff", fontSize: "13px", fontWeight: "700", cursor: "pointer", fontFamily: "inherit" },
                children: "Add to Cart"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "button",
            {
              onClick: onViewDetails,
              style: { width: "100%", padding: "11px", borderRadius: "12px", border: "1px solid " + alpha(accent, 0.3), background: "transparent", color: accent, fontSize: "13px", fontWeight: "700", cursor: "pointer", fontFamily: "inherit" },
              children: "View Details"
            }
          )
        ] })
      ]
    }
  );
};

// src/components/FileUpload/FileUpload.tsx
var import_react9 = require("react");
var import_jsx_runtime9 = require("react/jsx-runtime");
var FileUpload = ({
  accept = "*",
  multiple = true,
  maxSizeMB = 5,
  accent = "#6366f1",
  bg = "#0f172a",
  radius = "16px",
  label = "Drop files here or click to upload",
  subLabel = "Supports any file up to",
  onUpload = (id) => {
  }
}) => {
  const [files, setFiles] = (0, import_react9.useState)([]);
  const [dragging, setDragging] = (0, import_react9.useState)(false);
  const [error, setError] = (0, import_react9.useState)("");
  const inputRef = (0, import_react9.useRef)(null);
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${op})`;
  };
  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };
  const getIcon = (type) => {
    if (type.startsWith("image/")) return { path: "M21 19V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2zM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5l3.5-4.5z", color: "#a78bfa" };
    if (type.includes("pdf")) return { path: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8", color: "#f87171" };
    if (type.includes("video")) return { path: "M23 7l-7 5 7 5V7zM1 5h15a2 2 0 012 2v10a2 2 0 01-2 2H1a2 2 0 01-2-2V7a2 2 0 012-2z", color: "#34d399" };
    if (type.includes("audio")) return { path: "M9 18V5l12-2v13M9 18c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2zm12-2c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2z", color: "#fbbf24" };
    return { path: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6", color: "#94a3b8" };
  };
  const processFiles = (incoming) => {
    setError("");
    const valid = [];
    for (const f of incoming) {
      if (f.size > maxSizeMB * 1024 * 1024) {
        setError(`"${f.name}" exceeds ${maxSizeMB}MB limit.`);
        continue;
      }
      valid.push({ file: f, id: Math.random().toString(36).slice(2), progress: 0, done: false });
    }
    if (!valid.length) return;
    const newFiles = multiple ? [...files, ...valid] : valid;
    setFiles(newFiles);
    valid.forEach(({ id }) => {
      let p = 0;
      const t = setInterval(() => {
        p += Math.floor(Math.random() * 15) + 5;
        if (p >= 100) {
          p = 100;
          clearInterval(t);
          setFiles((prev) => prev.map((f) => f.id === id ? { ...f, progress: 100, done: true } : f));
          onUpload(id);
        } else {
          setFiles((prev) => prev.map((f) => f.id === id ? { ...f, progress: p } : f));
        }
      }, 200);
    });
  };
  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    processFiles(Array.from(e.dataTransfer.files));
  };
  const removeFile = (id) => setFiles((prev) => prev.filter((f) => f.id !== id));
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { style: { width: "320px", fontFamily: "system-ui, sans-serif" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
      "div",
      {
        onClick: () => inputRef.current?.click(),
        onDragOver: (e) => {
          e.preventDefault();
          setDragging(true);
        },
        onDragLeave: () => setDragging(false),
        onDrop: handleDrop,
        style: {
          background: dragging ? alpha(accent, 0.1) : "rgba(255,255,255,0.03)",
          border: `2px dashed ${dragging ? accent : "rgba(255,255,255,0.1)"}`,
          borderRadius: radius,
          padding: "32px 20px",
          textAlign: "center",
          cursor: "pointer",
          transition: "all 0.2s"
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            "input",
            {
              ref: inputRef,
              type: "file",
              accept,
              multiple,
              style: { display: "none" },
              onChange: (e) => processFiles(Array.from(e.target.files))
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { style: {
            width: "48px",
            height: "48px",
            borderRadius: "14px",
            background: alpha(accent, 0.12),
            border: `1px solid ${alpha(accent, 0.25)}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 14px",
            transition: "all 0.2s",
            transform: dragging ? "scale(1.1)" : "scale(1)"
          }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            "svg",
            {
              width: "22",
              height: "22",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: accent,
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("path", { d: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" })
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { style: { fontSize: "13px", fontWeight: "600", color: "#fff", margin: "0 0 4px" }, children: label }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { style: { fontSize: "11px", color: "rgba(255,255,255,0.3)", margin: 0 }, children: [
            subLabel,
            " ",
            maxSizeMB,
            "MB"
          ] })
        ]
      }
    ),
    error && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { style: {
      marginTop: "10px",
      padding: "9px 12px",
      borderRadius: "10px",
      background: "rgba(239,68,68,0.08)",
      border: "1px solid rgba(239,68,68,0.2)",
      display: "flex",
      alignItems: "center",
      gap: "8px"
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
        "svg",
        {
          width: "13",
          height: "13",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "#f87171",
          strokeWidth: "2.5",
          strokeLinecap: "round",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("circle", { cx: "12", cy: "12", r: "10" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("line", { x1: "12", y1: "8", x2: "12", y2: "12" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("line", { x1: "12", y1: "16", x2: "12.01", y2: "16" })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { style: { fontSize: "11px", color: "#f87171" }, children: error })
    ] }),
    files.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { style: { marginTop: "12px", display: "flex", flexDirection: "column", gap: "8px" }, children: files.map(({ file, id, progress, done }) => {
      const icon = getIcon(file.type);
      const preview = file.type.startsWith("image/") ? URL.createObjectURL(file) : null;
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { style: {
        background: "rgba(255,255,255,0.03)",
        border: `1px solid ${done ? alpha(accent, 0.2) : "rgba(255,255,255,0.07)"}`,
        borderRadius: "12px",
        padding: "10px 12px",
        transition: "border-color 0.3s"
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { style: {
            width: "36px",
            height: "36px",
            borderRadius: "8px",
            flexShrink: 0,
            background: preview ? `url(${preview}) center/cover` : alpha(icon.color, 0.12),
            border: `1px solid ${alpha(icon.color, 0.2)}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden"
          }, children: !preview && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            "svg",
            {
              width: "16",
              height: "16",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: icon.color,
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("path", { d: icon.path })
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { style: { flex: 1, minWidth: 0 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { style: {
              fontSize: "12px",
              fontWeight: "600",
              color: "#fff",
              margin: "0 0 2px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap"
            }, children: file.name }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { style: { fontSize: "10px", color: "rgba(255,255,255,0.3)", margin: 0 }, children: formatSize(file.size) })
          ] }),
          done ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { style: {
            width: "22px",
            height: "22px",
            borderRadius: "50%",
            background: "rgba(16,185,129,0.15)",
            border: "1px solid rgba(16,185,129,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0
          }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            "svg",
            {
              width: "10",
              height: "10",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "#34d399",
              strokeWidth: "3",
              strokeLinecap: "round",
              children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("polyline", { points: "20 6 9 17 4 12" })
            }
          ) }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            "button",
            {
              onClick: () => removeFile(id),
              style: {
                background: "transparent",
                border: "none",
                padding: "2px",
                cursor: "pointer",
                color: "rgba(255,255,255,0.25)",
                flexShrink: 0,
                transition: "color 0.2s"
              },
              onMouseEnter: (e) => e.currentTarget.style.color = "#f87171",
              onMouseLeave: (e) => e.currentTarget.style.color = "rgba(255,255,255,0.25)",
              children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                "svg",
                {
                  width: "14",
                  height: "14",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2.5",
                  strokeLinecap: "round",
                  children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("path", { d: "M18 6L6 18M6 6l12 12" })
                }
              )
            }
          )
        ] }),
        !done && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { style: {
          marginTop: "8px",
          height: "3px",
          background: "rgba(255,255,255,0.06)",
          borderRadius: "2px",
          overflow: "hidden"
        }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { style: {
          height: "100%",
          borderRadius: "2px",
          width: `${progress}%`,
          background: `linear-gradient(90deg, ${accent}, ${alpha(accent, 0.6)})`,
          transition: "width 0.2s ease"
        } }) })
      ] }, id);
    }) })
  ] });
};

// src/components/Footer/Footer.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
var Footer = ({
  logo = "VectorUI",
  links = ["Home", "Features", "Pricing", "Blog", "Contact"],
  copyright = "VectorUI",
  accent = "#6366f1",
  bg = "#0f172a"
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("footer", { style: {
    background: bg,
    borderTop: "1px solid rgba(255,255,255,0.06)",
    fontFamily: "system-ui, sans-serif",
    width: "100%",
    boxSizing: "border-box",
    padding: "28px 24px"
  }, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { style: {
    maxWidth: "900px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "20px"
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { style: {
        width: "26px",
        height: "26px",
        borderRadius: "7px",
        background: `linear-gradient(135deg, ${accent}, rgba(99,102,241,0.5))`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "12px",
        fontWeight: "800",
        color: "#fff"
      }, children: logo[0] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { style: { fontSize: "15px", fontWeight: "800", color: "#fff" }, children: logo })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { style: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px" }, children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      "a",
      {
        href: "#",
        style: {
          fontSize: "13px",
          color: "rgba(255,255,255,0.4)",
          textDecoration: "none",
          padding: "4px 12px",
          borderRadius: "8px",
          transition: "color 0.2s"
        },
        onMouseEnter: (e) => e.currentTarget.style.color = "rgba(255,255,255,0.85)",
        onMouseLeave: (e) => e.currentTarget.style.color = "rgba(255,255,255,0.4)",
        children: link
      },
      link
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { style: { width: "100%", height: "1px", background: "rgba(255,255,255,0.06)" } }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { style: { fontSize: "12px", color: "rgba(255,255,255,0.22)", margin: 0 }, children: [
      "\xA9 ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " ",
      copyright,
      ". All rights reserved."
    ] })
  ] }) });
};

// src/components/ImageCard/ImageCard.tsx
var import_react10 = require("react");
var import_jsx_runtime11 = require("react/jsx-runtime");
var ImageCard = ({
  image = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
  tag = "Travel",
  title = "Discover the Hidden Peaks of the Himalayas",
  description = "A breathtaking journey through untouched landscapes, ancient monasteries, and snow-capped summits that few have ever seen.",
  buttonText = "Read More",
  accent = "#6366f1",
  bg = "#0f172a",
  radius = "20px",
  onButtonClick = () => {
  }
}) => {
  const [hovered, setHovered] = (0, import_react10.useState)(false);
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${op})`;
  };
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
    "div",
    {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      style: {
        background: bg,
        borderRadius: radius,
        overflow: "hidden",
        width: "300px",
        border: `1px solid ${hovered ? alpha(accent, 0.3) : "rgba(255,255,255,0.07)"}`,
        fontFamily: "system-ui, sans-serif",
        transition: "border-color 0.25s, transform 0.25s",
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: hovered ? `0 16px 40px rgba(0,0,0,0.5)` : "0 4px 20px rgba(0,0,0,0.3)"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { style: { position: "relative", width: "100%", height: "180px", overflow: "hidden" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "img",
            {
              src: image,
              alt: title,
              style: {
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: hovered ? "scale(1.05)" : "scale(1)",
                transition: "transform 0.4s ease"
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { style: {
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)"
          } }),
          tag && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { style: {
            position: "absolute",
            top: "12px",
            left: "12px",
            padding: "4px 10px",
            borderRadius: "20px",
            background: alpha(accent, 0.85),
            fontSize: "10px",
            fontWeight: "700",
            color: "#fff",
            letterSpacing: "0.5px",
            textTransform: "uppercase"
          }, children: tag })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { style: { padding: "18px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h3", { style: {
            fontSize: "15px",
            fontWeight: "700",
            color: "#fff",
            margin: "0 0 8px",
            lineHeight: 1.4
          }, children: title }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { style: {
            fontSize: "13px",
            color: "rgba(255,255,255,0.45)",
            lineHeight: 1.65,
            margin: "0 0 18px"
          }, children: description }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "button",
            {
              onClick: onButtonClick,
              style: {
                width: "100%",
                padding: "11px",
                borderRadius: "12px",
                border: "none",
                background: `linear-gradient(135deg, ${accent}, ${alpha(accent, 0.7)})`,
                color: "#fff",
                fontSize: "13px",
                fontWeight: "700",
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "opacity 0.2s"
              },
              onMouseEnter: (e) => e.currentTarget.style.opacity = "0.85",
              onMouseLeave: (e) => e.currentTarget.style.opacity = "1",
              children: buttonText
            }
          )
        ] })
      ]
    }
  );
};

// src/components/ImageSlider/ImageSlider.tsx
var import_react11 = require("react");
var import_jsx_runtime12 = require("react/jsx-runtime");
var ImageSlider = ({
  images = [
    {
      src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
      title: "Hidden Peaks of Himalayas",
      tag: "Travel"
    },
    {
      src: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&q=80",
      title: "City Lights at Night",
      tag: "Urban"
    },
    {
      src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=600&q=80",
      title: "Tropical Beach Paradise",
      tag: "Nature"
    },
    {
      src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80",
      title: "Starry Mountain Night",
      tag: "Adventure"
    }
  ],
  accent = "#6366f1",
  bg = "#0f172a",
  radius = "20px",
  showDots = true,
  showCaption = true,
  autoPlay = false
}) => {
  const [current, setCurrent] = (0, import_react11.useState)(0);
  const [dir, setDir] = (0, import_react11.useState)(null);
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${op})`;
  };
  const prev = () => {
    setDir("left");
    setCurrent((c) => (c - 1 + images.length) % images.length);
  };
  const next = () => {
    setDir("right");
    setCurrent((c) => (c + 1) % images.length);
  };
  const goTo = (i) => {
    setDir(i > current ? "right" : "left");
    setCurrent(i);
  };
  const img = images[current];
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { style: {
    background: bg,
    borderRadius: radius,
    overflow: "hidden",
    width: "300px",
    border: "1px solid rgba(255,255,255,0.07)",
    fontFamily: "system-ui, sans-serif",
    boxShadow: "0 10px 40px rgba(0,0,0,0.4)"
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { style: { position: "relative", width: "100%", height: "200px", overflow: "hidden", background: "#000" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        "img",
        {
          src: img.src,
          alt: img.title,
          style: {
            width: "100%",
            height: "100%",
            objectFit: "cover",
            animation: `sliderFade 0.35s ease`
          }
        },
        current
      ),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("style", { children: `@keyframes sliderFade { from { opacity: 0; transform: scale(1.03); } to { opacity: 1; transform: scale(1); } }` }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { style: {
        position: "absolute",
        inset: 0,
        background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)"
      } }),
      img.tag && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { style: {
        position: "absolute",
        top: "12px",
        left: "12px",
        padding: "4px 10px",
        borderRadius: "20px",
        background: alpha(accent, 0.85),
        fontSize: "10px",
        fontWeight: "700",
        color: "#fff",
        letterSpacing: "0.5px",
        textTransform: "uppercase"
      }, children: img.tag }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { style: {
        position: "absolute",
        top: "12px",
        right: "12px",
        padding: "4px 10px",
        borderRadius: "20px",
        background: "rgba(0,0,0,0.5)",
        fontSize: "10px",
        fontWeight: "600",
        color: "rgba(255,255,255,0.7)"
      }, children: [
        current + 1,
        " / ",
        images.length
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        "button",
        {
          onClick: prev,
          style: {
            position: "absolute",
            left: "10px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "34px",
            height: "34px",
            borderRadius: "50%",
            background: "rgba(0,0,0,0.5)",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "#fff",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background 0.2s",
            padding: 0
          },
          onMouseEnter: (e) => e.currentTarget.style.background = alpha(accent, 0.8),
          onMouseLeave: (e) => e.currentTarget.style.background = "rgba(0,0,0,0.5)",
          children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
            "svg",
            {
              width: "14",
              height: "14",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2.5",
              strokeLinecap: "round",
              children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("polyline", { points: "15 18 9 12 15 6" })
            }
          )
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        "button",
        {
          onClick: next,
          style: {
            position: "absolute",
            right: "10px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "34px",
            height: "34px",
            borderRadius: "50%",
            background: "rgba(0,0,0,0.5)",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "#fff",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background 0.2s",
            padding: 0
          },
          onMouseEnter: (e) => e.currentTarget.style.background = alpha(accent, 0.8),
          onMouseLeave: (e) => e.currentTarget.style.background = "rgba(0,0,0,0.5)",
          children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
            "svg",
            {
              width: "14",
              height: "14",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2.5",
              strokeLinecap: "round",
              children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("polyline", { points: "9 18 15 12 9 6" })
            }
          )
        }
      )
    ] }),
    showCaption && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { style: { padding: "14px 16px 4px" }, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      "p",
      {
        style: {
          fontSize: "14px",
          fontWeight: "700",
          color: "#fff",
          margin: 0,
          lineHeight: 1.4,
          animation: "sliderFade 0.3s ease"
        },
        children: img.title
      },
      current + "-title"
    ) }),
    showDots && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { style: {
      display: "flex",
      justifyContent: "center",
      gap: "6px",
      padding: "12px 16px 16px"
    }, children: images.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      "button",
      {
        onClick: () => goTo(i),
        style: {
          width: i === current ? "20px" : "6px",
          height: "6px",
          borderRadius: "3px",
          border: "none",
          cursor: "pointer",
          padding: 0,
          background: i === current ? accent : "rgba(255,255,255,0.2)",
          transition: "all 0.25s ease"
        }
      },
      i
    )) })
  ] });
};

// src/components/InvoiceCard/InvoiceCard.tsx
var import_react12 = require("react");
var import_jsx_runtime13 = require("react/jsx-runtime");
var InvoiceCard = ({
  invoiceNumber = "INV-2024-001",
  date = "21 March 2024",
  dueDate = "31 March 2024",
  from = {
    name: "VectorUI Inc.",
    email: "billing@vectorui.com",
    address: "123 Tech Street, San Francisco, CA"
  },
  to = {
    name: "Aryan Sharma",
    email: "aryan@example.com",
    address: "456 Dev Lane, Mumbai, India"
  },
  items = [
    { name: "Pro Plan Subscription", qty: 1, price: 29 },
    { name: "Extra AI Credits (500)", qty: 2, price: 9 },
    { name: "Custom Domain Setup", qty: 1, price: 15 }
  ],
  taxRate = 18,
  currency = "$",
  accent = "#6366f1",
  bg = "#0f172a",
  radius = "20px",
  status = "unpaid",
  onPayClick = () => {
  },
  onDownloadClick = () => {
  }
}) => {
  const [paid, setPaid] = (0, import_react12.useState)(status === "paid");
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${op})`;
  };
  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  const tax = parseFloat((subtotal * taxRate / 100).toFixed(2));
  const total = parseFloat((subtotal + tax).toFixed(2));
  const statusConfig = {
    paid: { label: "Paid", bg: "rgba(16,185,129,0.15)", color: "#34d399", border: "rgba(16,185,129,0.3)" },
    unpaid: { label: "Unpaid", bg: "rgba(239,68,68,0.12)", color: "#f87171", border: "rgba(239,68,68,0.3)" },
    pending: { label: "Pending", bg: "rgba(245,158,11,0.12)", color: "#fbbf24", border: "rgba(245,158,11,0.3)" }
  };
  const sc = statusConfig[paid ? "paid" : status] || statusConfig.unpaid;
  const Row = ({ label, value, bold, large, accentColor }) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { style: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "5px 0"
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { style: {
      fontSize: large ? "14px" : "12px",
      fontWeight: bold ? "700" : "400",
      color: large ? "#fff" : "rgba(255,255,255,0.45)"
    }, children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { style: {
      fontSize: large ? "16px" : "13px",
      fontWeight: bold ? "800" : "600",
      color: accentColor || (large ? "#fff" : "rgba(255,255,255,0.85)")
    }, children: [
      currency,
      typeof value === "number" ? value.toFixed(2) : value
    ] })
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { style: {
    background: bg,
    borderRadius: radius,
    padding: "24px",
    width: "340px",
    fontFamily: "system-ui, sans-serif",
    border: "1px solid rgba(255,255,255,0.07)",
    boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
    color: "#fff"
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "7px", marginBottom: "4px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { style: {
            width: "24px",
            height: "24px",
            borderRadius: "6px",
            background: `linear-gradient(135deg, ${accent}, ${alpha(accent, 0.6)})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "11px",
            fontWeight: "800",
            color: "#fff"
          }, children: "V" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { style: { fontSize: "14px", fontWeight: "800" }, children: from.name })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { style: { fontSize: "11px", color: "rgba(255,255,255,0.3)", margin: 0 }, children: invoiceNumber })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { style: {
        padding: "4px 12px",
        borderRadius: "20px",
        fontSize: "11px",
        fontWeight: "700",
        background: sc.bg,
        color: sc.color,
        border: `1px solid ${sc.border}`,
        textTransform: "uppercase",
        letterSpacing: "0.5px"
      }, children: sc.label })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "12px",
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.06)",
      borderRadius: "12px",
      padding: "14px",
      marginBottom: "20px"
    }, children: [{ label: "From", info: from }, { label: "To", info: to }].map(({ label, info }) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { style: { fontSize: "10px", fontWeight: "700", color: "rgba(255,255,255,0.25)", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "5px" }, children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { style: { fontSize: "12px", fontWeight: "700", color: "#fff", margin: "0 0 2px" }, children: info.name }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { style: { fontSize: "11px", color: "rgba(255,255,255,0.35)", margin: "0 0 2px" }, children: info.email }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { style: { fontSize: "10px", color: "rgba(255,255,255,0.25)", margin: 0, lineHeight: 1.4 }, children: info.address })
    ] }, label)) }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { style: { display: "flex", gap: "10px", marginBottom: "20px" }, children: [{ label: "Issue Date", val: date }, { label: "Due Date", val: dueDate }].map(({ label, val }) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { style: {
      flex: 1,
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.06)",
      borderRadius: "10px",
      padding: "10px 12px"
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { style: { fontSize: "10px", color: "rgba(255,255,255,0.25)", textTransform: "uppercase", letterSpacing: "0.8px", margin: "0 0 3px", fontWeight: "700" }, children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { style: { fontSize: "12px", fontWeight: "700", color: "#fff", margin: 0 }, children: val })
    ] }, label)) }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { style: { marginBottom: "16px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { style: {
        display: "grid",
        gridTemplateColumns: "1fr auto auto",
        gap: "8px",
        padding: "6px 8px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        marginBottom: "4px"
      }, children: ["Item", "Qty", "Amount"].map((h) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { style: { fontSize: "10px", fontWeight: "700", color: "rgba(255,255,255,0.25)", textTransform: "uppercase", letterSpacing: "0.8px", textAlign: h !== "Item" ? "right" : "left" }, children: h }, h)) }),
      items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { style: {
        display: "grid",
        gridTemplateColumns: "1fr auto auto",
        gap: "8px",
        padding: "8px",
        borderRadius: "8px",
        background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent"
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { style: { fontSize: "12px", color: "rgba(255,255,255,0.75)" }, children: item.name }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { style: { fontSize: "12px", color: "rgba(255,255,255,0.35)", textAlign: "right" }, children: [
          "\xD7",
          item.qty
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { style: { fontSize: "12px", fontWeight: "600", color: "#fff", textAlign: "right" }, children: [
          currency,
          (item.qty * item.price).toFixed(2)
        ] })
      ] }, i))
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { style: {
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.06)",
      borderRadius: "12px",
      padding: "12px 14px",
      marginBottom: "20px"
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Row, { label: "Subtotal", value: subtotal }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Row, { label: `Tax (${taxRate}%)`, value: tax }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { style: { height: "1px", background: "rgba(255,255,255,0.07)", margin: "8px 0" } }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Row, { label: "Total", value: total, bold: true, large: true, accentColor: accent })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { style: { display: "flex", gap: "8px" }, children: [
      !paid && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
        "button",
        {
          onClick: () => {
            setPaid(true);
            onPayClick();
          },
          style: {
            flex: 1,
            padding: "11px",
            borderRadius: "12px",
            border: "none",
            background: `linear-gradient(135deg, ${accent}, ${alpha(accent, 0.7)})`,
            color: "#fff",
            fontSize: "13px",
            fontWeight: "700",
            cursor: "pointer",
            fontFamily: "inherit",
            transition: "opacity 0.2s"
          },
          onMouseEnter: (e) => e.currentTarget.style.opacity = "0.85",
          onMouseLeave: (e) => e.currentTarget.style.opacity = "1",
          children: [
            "Pay ",
            currency,
            total.toFixed(2)
          ]
        }
      ),
      paid && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { style: {
        flex: 1,
        padding: "11px",
        borderRadius: "12px",
        background: "rgba(16,185,129,0.1)",
        border: "1px solid rgba(16,185,129,0.25)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "6px",
        fontSize: "13px",
        fontWeight: "700",
        color: "#34d399"
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          "svg",
          {
            width: "14",
            height: "14",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2.5",
            strokeLinecap: "round",
            children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("polyline", { points: "20 6 9 17 4 12" })
          }
        ),
        "Payment Done"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
        "button",
        {
          onClick: onDownloadClick,
          style: {
            width: "42px",
            padding: "11px",
            borderRadius: "12px",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "rgba(255,255,255,0.5)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.2s"
          },
          onMouseEnter: (e) => {
            e.currentTarget.style.color = "#fff";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)";
          },
          onMouseLeave: (e) => {
            e.currentTarget.style.color = "rgba(255,255,255,0.5)";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            "svg",
            {
              width: "15",
              height: "15",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("path", { d: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" })
            }
          )
        }
      )
    ] })
  ] });
};

// src/components/Loader/Loader.tsx
var import_react13 = require("react");
var import_jsx_runtime14 = require("react/jsx-runtime");
var Loader = ({
  type = "spinner",
  size = 48,
  accent = "#6366f1",
  bg = "transparent",
  label = "",
  speed = 1
}) => {
  const [dots, setDots] = (0, import_react13.useState)(0);
  const [progress, setProgress] = (0, import_react13.useState)(0);
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${op})`;
  };
  (0, import_react13.useEffect)(() => {
    if (type === "dots") {
      const t = setInterval(() => setDots((d) => (d + 1) % 4), 400 / speed);
      return () => clearInterval(t);
    }
    if (type === "bar") {
      const t = setInterval(() => setProgress((p) => p >= 100 ? 0 : p + 2), 30 / speed);
      return () => clearInterval(t);
    }
  }, [type, speed]);
  const dur = `${1 / speed}s`;
  const wrapStyle = {
    display: "inline-flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    background: bg,
    padding: bg !== "transparent" ? "24px" : "0",
    borderRadius: "16px",
    fontFamily: "system-ui, sans-serif"
  };
  const labelEl = label ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { style: { fontSize: "13px", color: "rgba(255,255,255,0.45)", letterSpacing: "0.3px" }, children: label }) : null;
  if (type === "spinner") return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { style: wrapStyle, children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("svg", { width: size, height: size, viewBox: "0 0 48 48", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
        "circle",
        {
          cx: "24",
          cy: "24",
          r: "20",
          fill: "none",
          stroke: alpha(accent, 0.15),
          strokeWidth: "4"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
        "circle",
        {
          cx: "24",
          cy: "24",
          r: "20",
          fill: "none",
          stroke: accent,
          strokeWidth: "4",
          strokeLinecap: "round",
          strokeDasharray: "31.4 94.2",
          style: { transformOrigin: "center", animation: `spin ${dur} linear infinite` }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("style", { children: `@keyframes spin { to { transform: rotate(360deg); } }` })
    ] }),
    labelEl
  ] });
  if (type === "pulse") return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { style: wrapStyle, children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { style: { position: "relative", width: size, height: size }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { style: {
        position: "absolute",
        inset: 0,
        borderRadius: "50%",
        background: alpha(accent, 0.2),
        animation: `pulse ${dur} ease-out infinite`
      } }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { style: {
        position: "absolute",
        inset: "25%",
        borderRadius: "50%",
        background: accent
      } }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("style", { children: `@keyframes pulse { 0%{transform:scale(1);opacity:1} 100%{transform:scale(2);opacity:0} }` })
    ] }),
    labelEl
  ] });
  if (type === "dots") return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { style: wrapStyle, children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { style: { display: "flex", gap: "8px", alignItems: "center" }, children: [0, 1, 2].map((i) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { style: {
      width: size / 5,
      height: size / 5,
      borderRadius: "50%",
      background: dots === i ? accent : alpha(accent, 0.25),
      transition: "background 0.2s"
    } }, i)) }),
    labelEl
  ] });
  if (type === "bar") return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { style: wrapStyle, children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { style: {
      width: size * 3,
      height: size / 8,
      background: alpha(accent, 0.15),
      borderRadius: "99px",
      overflow: "hidden"
    }, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { style: {
      height: "100%",
      borderRadius: "99px",
      background: accent,
      width: `${progress}%`,
      transition: "width 0.03s linear"
    } }) }),
    labelEl
  ] });
  if (type === "ring") return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { style: wrapStyle, children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { style: {
      width: size,
      height: size,
      borderRadius: "50%",
      border: `4px solid ${alpha(accent, 0.15)}`,
      borderTop: `4px solid ${accent}`,
      borderRight: `4px solid ${accent}`,
      animation: `spin ${dur} linear infinite`
    } }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("style", { children: `@keyframes spin { to { transform: rotate(360deg); } }` }),
    labelEl
  ] });
  return null;
};

// src/components/Navbar/Navbar.tsx
var import_react14 = require("react");
var import_jsx_runtime15 = require("react/jsx-runtime");
var Navbar = ({
  logo = "VectorUI",
  links = ["Home", "Features", "Pricing", "Blog"],
  ctaText = "Get Started",
  accent = "#6366f1",
  bg = "#0f172a",
  onCtaClick = () => {
  },
  onLinkClick = (link) => {
  }
}) => {
  const [scrolled, setScrolled] = (0, import_react14.useState)(false);
  const [menuOpen, setMenuOpen] = (0, import_react14.useState)(false);
  const [active, setActive] = (0, import_react14.useState)("Home");
  const [isMobile, setIsMobile] = (0, import_react14.useState)(false);
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${op})`;
  };
  (0, import_react14.useEffect)(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);
  (0, import_react14.useEffect)(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);
  (0, import_react14.useEffect)(() => {
    if (!isMobile) setMenuOpen(false);
  }, [isMobile]);
  const handleLink = (link) => {
    setActive(link);
    setMenuOpen(false);
    onLinkClick(link);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("style", { children: `
        @keyframes nbSlideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .nb-link:hover { color: rgba(255,255,255,0.9) !important; background: rgba(255,255,255,0.05) !important; }
        .nb-cta:hover  { opacity: 0.85 !important; }
        .nb-ham:hover  { background: rgba(255,255,255,0.1) !important; }
        .nb-mlink:hover { background: rgba(255,255,255,0.06) !important; }
      ` }),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("nav", { style: {
      position: "sticky",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1e3,
      background: scrolled ? alpha(bg, 0.96) : bg,
      borderBottom: `1px solid ${scrolled ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.04)"}`,
      backdropFilter: scrolled ? "blur(12px)" : "none",
      WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
      transition: "all 0.3s ease",
      fontFamily: "system-ui, -apple-system, sans-serif",
      width: "100%",
      boxSizing: "border-box"
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { style: {
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 20px",
        height: isMobile ? "56px" : "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "16px",
        boxSizing: "border-box"
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", flexShrink: 0 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { style: {
            width: isMobile ? "26px" : "30px",
            height: isMobile ? "26px" : "30px",
            borderRadius: "8px",
            background: `linear-gradient(135deg, ${accent}, ${alpha(accent, 0.6)})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: isMobile ? "12px" : "14px",
            fontWeight: "800",
            color: "#fff",
            flexShrink: 0
          }, children: logo[0] }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { style: {
            fontSize: isMobile ? "14px" : "16px",
            fontWeight: "800",
            color: "#fff",
            letterSpacing: "-0.3px"
          }, children: logo })
        ] }),
        !isMobile && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { style: { display: "flex", alignItems: "center", gap: "2px", flex: 1, justifyContent: "center" }, children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          "button",
          {
            className: "nb-link",
            onClick: () => handleLink(link),
            style: {
              background: active === link ? alpha(accent, 0.12) : "transparent",
              border: "none",
              padding: "7px 16px",
              borderRadius: "9px",
              fontSize: "14px",
              fontWeight: active === link ? "700" : "500",
              color: active === link ? accent : "rgba(255,255,255,0.5)",
              cursor: "pointer",
              transition: "all 0.2s",
              fontFamily: "inherit",
              whiteSpace: "nowrap"
            },
            children: link
          },
          link
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
            "button",
            {
              className: "nb-cta",
              onClick: onCtaClick,
              style: {
                padding: isMobile ? "7px 14px" : "9px 20px",
                borderRadius: "10px",
                border: "none",
                background: `linear-gradient(135deg, ${accent}, ${alpha(accent, 0.75)})`,
                color: "#fff",
                fontSize: isMobile ? "12px" : "13px",
                fontWeight: "700",
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "opacity 0.2s",
                whiteSpace: "nowrap"
              },
              children: ctaText
            }
          ),
          isMobile && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
            "button",
            {
              className: "nb-ham",
              onClick: () => setMenuOpen((o) => !o),
              style: {
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                width: "34px",
                height: "34px",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "5px",
                transition: "background 0.2s",
                flexShrink: 0,
                padding: 0
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { style: {
                  width: "16px",
                  height: "1.5px",
                  background: "rgba(255,255,255,0.7)",
                  borderRadius: "2px",
                  transform: menuOpen ? "rotate(45deg) translate(4px, 4px)" : "none",
                  transition: "transform 0.25s"
                } }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { style: {
                  width: "16px",
                  height: "1.5px",
                  background: "rgba(255,255,255,0.7)",
                  borderRadius: "2px",
                  opacity: menuOpen ? 0 : 1,
                  transition: "opacity 0.2s"
                } }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { style: {
                  width: "16px",
                  height: "1.5px",
                  background: "rgba(255,255,255,0.7)",
                  borderRadius: "2px",
                  transform: menuOpen ? "rotate(-45deg) translate(4px, -4px)" : "none",
                  transition: "transform 0.25s"
                } })
              ]
            }
          )
        ] })
      ] }),
      isMobile && menuOpen && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { style: {
        animation: "nbSlideDown 0.2s ease",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "10px 16px 16px",
        display: "flex",
        flexDirection: "column",
        gap: "3px",
        background: alpha(bg, 0.98)
      }, children: [
        links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
          "button",
          {
            className: "nb-mlink",
            onClick: () => handleLink(link),
            style: {
              background: active === link ? alpha(accent, 0.1) : "transparent",
              border: "none",
              padding: "11px 14px",
              borderRadius: "10px",
              fontSize: "14px",
              fontWeight: active === link ? "700" : "500",
              color: active === link ? accent : "rgba(255,255,255,0.55)",
              cursor: "pointer",
              textAlign: "left",
              fontFamily: "inherit",
              width: "100%",
              transition: "all 0.15s",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            },
            children: [
              link,
              active === link && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                "svg",
                {
                  width: "14",
                  height: "14",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: accent,
                  strokeWidth: "2.5",
                  strokeLinecap: "round",
                  children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("polyline", { points: "9 18 15 12 9 6" })
                }
              )
            ]
          },
          link
        )),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { style: { height: "1px", background: "rgba(255,255,255,0.07)", margin: "8px 0" } }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          "button",
          {
            onClick: () => {
              setMenuOpen(false);
              onCtaClick();
            },
            style: {
              background: `linear-gradient(135deg, ${accent}, ${alpha(accent, 0.75)})`,
              border: "none",
              padding: "12px",
              borderRadius: "12px",
              fontSize: "14px",
              fontWeight: "700",
              color: "#fff",
              cursor: "pointer",
              fontFamily: "inherit",
              width: "100%"
            },
            children: ctaText
          }
        )
      ] })
    ] })
  ] });
};

// src/components/NotificationToast/NotificationToast.tsx
var import_react15 = require("react");
var import_jsx_runtime16 = require("react/jsx-runtime");
var NotificationToast = ({
  title = "New Message",
  message = "You have a new notification from the team.",
  type = "success",
  duration = 3e3,
  accent = "#6366f1",
  bg = "#0f172a",
  radius = "14px",
  showProgress = true
}) => {
  const [visible, setVisible] = (0, import_react15.useState)(true);
  const [progress, setProgress] = (0, import_react15.useState)(100);
  const typeColors = {
    success: "#10b981",
    error: "#ef4444",
    warning: "#f59e0b",
    info: "#3b82f6"
  };
  const typeIcons = {
    success: "M5 13l4 4L19 7",
    error: "M6 18L18 6M6 6l12 12",
    warning: "M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z",
    info: "M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20A10 10 0 0012 2z"
  };
  const color = typeColors[type] || accent;
  (0, import_react15.useEffect)(() => {
    if (!showProgress) return;
    const step = 100 / (duration / 50);
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p <= 0) {
          clearInterval(timer);
          setVisible(false);
          return 0;
        }
        return p - step;
      });
    }, 50);
    return () => clearInterval(timer);
  }, [duration, showProgress]);
  if (!visible) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { style: {
    background: bg,
    borderRadius: radius,
    padding: "16px 18px",
    width: "320px",
    color: "white",
    fontFamily: "system-ui, sans-serif",
    boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
    border: `1px solid rgba(255,255,255,0.08)`,
    position: "relative",
    overflow: "hidden"
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { style: { display: "flex", alignItems: "flex-start", gap: "12px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { style: {
        width: 36,
        height: 36,
        borderRadius: "10px",
        flexShrink: 0,
        background: `${color}22`,
        border: `1px solid ${color}44`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
        "svg",
        {
          width: "16",
          height: "16",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: color,
          strokeWidth: "2.5",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: typeIcons[type] || typeIcons.info })
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { style: { flex: 1, minWidth: 0 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { style: { fontSize: "14px", fontWeight: "700", marginBottom: "3px" }, children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { style: { fontSize: "12px", color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }, children: message })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
        "button",
        {
          onClick: () => setVisible(false),
          style: {
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: "rgba(255,255,255,0.3)",
            padding: "2px",
            flexShrink: 0,
            lineHeight: 1
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
            "svg",
            {
              width: "14",
              height: "14",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2.5",
              strokeLinecap: "round",
              children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M18 6L6 18M6 6l12 12" })
            }
          )
        }
      )
    ] }),
    showProgress && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { style: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      height: "3px",
      background: "rgba(255,255,255,0.07)"
    }, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { style: {
      height: "100%",
      width: `${progress}%`,
      background: color,
      transition: "width 0.05s linear",
      borderRadius: "0 2px 2px 0"
    } }) })
  ] });
};

// src/components/OTPInput/OTPInput.tsx
var import_react16 = require("react");
var import_jsx_runtime17 = require("react/jsx-runtime");
var OTPInput = ({
  length = 6,
  onComplete = (val) => {
  },
  onCancel = () => {
  },
  accent = "#6366f1",
  bg = "#0f172a",
  radius = "16px",
  label = "Enter verification code",
  subLabel = "We sent a code to your email",
  errorText = "",
  resendText = "Resend code",
  onResend = () => {
  }
}) => {
  const [otp, setOtp] = (0, import_react16.useState)(Array(length).fill(""));
  const [focused, setFocused] = (0, import_react16.useState)(0);
  const [completed, setCompleted] = (0, import_react16.useState)(false);
  const [resendTimer, setResendTimer] = (0, import_react16.useState)(30);
  const inputs = (0, import_react16.useRef)([]);
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${op})`;
  };
  (0, import_react16.useEffect)(() => {
    inputs.current[0]?.focus();
  }, []);
  (0, import_react16.useEffect)(() => {
    if (resendTimer <= 0) return;
    const t = setInterval(() => setResendTimer((s) => s - 1), 1e3);
    return () => clearInterval(t);
  }, [resendTimer]);
  const handleChange = (e, i) => {
    const val = e.target.value.replace(/\D/g, "").slice(-1);
    const newOtp = [...otp];
    newOtp[i] = val;
    setOtp(newOtp);
    if (val && i < length - 1) {
      inputs.current[i + 1]?.focus();
      setFocused(i + 1);
    }
    if (newOtp.every((v) => v !== "")) {
      setCompleted(true);
      onComplete(newOtp.join(""));
    } else {
      setCompleted(false);
    }
  };
  const handleKeyDown = (e, i) => {
    if (e.key === "Backspace") {
      const newOtp = [...otp];
      if (otp[i]) {
        newOtp[i] = "";
        setOtp(newOtp);
      } else if (i > 0) {
        newOtp[i - 1] = "";
        setOtp(newOtp);
        inputs.current[i - 1]?.focus();
        setFocused(i - 1);
      }
      setCompleted(false);
    }
    if (e.key === "ArrowLeft" && i > 0) {
      inputs.current[i - 1]?.focus();
      setFocused(i - 1);
    }
    if (e.key === "ArrowRight" && i < length - 1) {
      inputs.current[i + 1]?.focus();
      setFocused(i + 1);
    }
  };
  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!pasted) return;
    const newOtp = [...otp];
    pasted.split("").forEach((ch, i) => {
      newOtp[i] = ch;
    });
    setOtp(newOtp);
    const nextIndex = Math.min(pasted.length, length - 1);
    inputs.current[nextIndex]?.focus();
    setFocused(nextIndex);
    if (newOtp.every((v) => v !== "")) {
      setCompleted(true);
      onComplete(newOtp.join(""));
    }
  };
  const handleResend = () => {
    setOtp(Array(length).fill(""));
    setCompleted(false);
    setResendTimer(30);
    inputs.current[0]?.focus();
    setFocused(0);
    onResend();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { style: {
    background: bg,
    borderRadius: radius,
    padding: "28px 24px",
    width: "fit-content",
    fontFamily: "system-ui, sans-serif",
    border: "1px solid rgba(255,255,255,0.07)",
    boxShadow: "0 10px 40px rgba(0,0,0,0.4)"
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { style: { textAlign: "center", marginBottom: "24px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { style: {
        width: "44px",
        height: "44px",
        borderRadius: "12px",
        background: alpha(accent, 0.12),
        border: `1px solid ${alpha(accent, 0.25)}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 14px"
      }, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
        "svg",
        {
          width: "20",
          height: "20",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: accent,
          strokeWidth: "2",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("rect", { x: "2", y: "7", width: "20", height: "14", rx: "2" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("path", { d: "M16 3l-4 4-4-4" })
          ]
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { style: { fontSize: "15px", fontWeight: "700", color: "#fff", margin: "0 0 5px" }, children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { style: { fontSize: "12px", color: "rgba(255,255,255,0.35)", margin: 0 }, children: subLabel })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { style: { display: "flex", gap: "10px", justifyContent: "center", marginBottom: "8px" }, children: otp.map((val, i) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      "input",
      {
        ref: (el) => {
          inputs.current[i] = el;
        },
        type: "text",
        inputMode: "numeric",
        maxLength: 1,
        value: val,
        onChange: (e) => handleChange(e, i),
        onKeyDown: (e) => handleKeyDown(e, i),
        onPaste: handlePaste,
        onFocus: () => setFocused(i),
        style: {
          width: "44px",
          height: "52px",
          textAlign: "center",
          fontSize: "20px",
          fontWeight: "700",
          color: "#fff",
          background: val ? alpha(accent, 0.1) : "rgba(255,255,255,0.04)",
          border: `1.5px solid ${errorText ? "rgba(239,68,68,0.6)" : focused === i ? accent : val ? alpha(accent, 0.4) : "rgba(255,255,255,0.1)"}`,
          borderRadius: "12px",
          outline: "none",
          caretColor: accent,
          transition: "all 0.2s",
          fontFamily: "inherit"
        }
      },
      i
    )) }),
    length === 6 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { style: { display: "flex", justifyContent: "center", marginBottom: "8px" }, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { style: { display: "flex", gap: "10px" }, children: [
      [0, 1, 2].map((i) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { style: { width: "44px" } }, i)),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { style: { width: "10px", display: "flex", alignItems: "center", justifyContent: "center" }, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { style: { width: "6px", height: "1.5px", background: "rgba(255,255,255,0.15)", borderRadius: "1px" } }) }),
      [0, 1, 2].map((i) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { style: { width: "44px" } }, i))
    ] }) }),
    errorText && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { style: {
      fontSize: "12px",
      color: "#f87171",
      textAlign: "center",
      margin: "6px 0 0",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "5px"
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
        "svg",
        {
          width: "12",
          height: "12",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2.5",
          strokeLinecap: "round",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("circle", { cx: "12", cy: "12", r: "10" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("line", { x1: "12", y1: "8", x2: "12", y2: "12" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("line", { x1: "12", y1: "16", x2: "12.01", y2: "16" })
          ]
        }
      ),
      errorText
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      "button",
      {
        onClick: () => completed && onComplete(otp.join("")),
        disabled: !completed,
        style: {
          width: "100%",
          padding: "12px",
          borderRadius: "12px",
          border: "none",
          marginTop: "20px",
          background: completed ? `linear-gradient(135deg, ${accent}, ${alpha(accent, 0.7)})` : "rgba(255,255,255,0.06)",
          color: completed ? "#fff" : "rgba(255,255,255,0.25)",
          fontSize: "14px",
          fontWeight: "700",
          cursor: completed ? "pointer" : "not-allowed",
          fontFamily: "inherit",
          transition: "all 0.25s"
        },
        children: completed ? "Verify Code" : `Enter ${length - otp.filter((v) => v).length} more digit${length - otp.filter((v) => v).length !== 1 ? "s" : ""}`
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { style: { textAlign: "center", fontSize: "12px", color: "rgba(255,255,255,0.25)", margin: "14px 0 0" }, children: [
      "Didn't receive it?",
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        "button",
        {
          onClick: handleResend,
          disabled: resendTimer > 0,
          style: {
            background: "transparent",
            border: "none",
            padding: 0,
            fontSize: "12px",
            fontWeight: "700",
            color: resendTimer > 0 ? "rgba(255,255,255,0.25)" : accent,
            cursor: resendTimer > 0 ? "default" : "pointer",
            fontFamily: "inherit"
          },
          children: resendTimer > 0 ? `${resendText} (${resendTimer}s)` : resendText
        }
      )
    ] })
  ] });
};

// src/components/PageLoader/PageLoader.tsx
var import_react17 = require("react");
var import_jsx_runtime18 = require("react/jsx-runtime");
var PageLoader = ({
  logo = "VectorUI",
  accent = "#6366f1",
  bg = "",
  type = "spinner",
  loadingText = "Loading...",
  subText = "",
  duration = 6e3,
  onComplete = () => {
  }
}) => {
  const [progress, setProgress] = (0, import_react17.useState)(0);
  const [done, setDone] = (0, import_react17.useState)(false);
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${op})`;
  };
  (0, import_react17.useEffect)(() => {
    const steps = 100;
    const interval = duration / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += 1;
      setProgress(current);
      if (current >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          setDone(true);
          onComplete();
        }, 300);
      }
    }, interval);
    return () => clearInterval(timer);
  }, [duration]);
  if (done) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("style", { children: `
        @keyframes pl-spin  { to { transform: rotate(360deg); } }
        @keyframes pl-pulse { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(1.15);opacity:0.7} }
        @keyframes pl-dot   { 0%,80%,100%{transform:scale(0.6);opacity:0.3} 40%{transform:scale(1);opacity:1} }
        @keyframes pl-fade  { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pl-bar   { 0%{background-position:0% 50%} 100%{background-position:200% 50%} }
      ` }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { style: {
      width: "100%",
      height: "100%",
      background: bg,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "28px",
      fontFamily: "system-ui, -apple-system, sans-serif",
      animation: "pl-fade 0.3s ease"
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { style: {
        position: "absolute",
        top: "-100px",
        left: "-100px",
        width: "400px",
        height: "400px",
        borderRadius: "50%",
        background: `radial-gradient(circle, ${alpha(accent, 0.12)}, transparent 70%)`,
        filter: "blur(60px)",
        pointerEvents: "none"
      } }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { style: {
        position: "absolute",
        bottom: "-100px",
        right: "-100px",
        width: "350px",
        height: "350px",
        borderRadius: "50%",
        background: `radial-gradient(circle, ${alpha(accent, 0.08)}, transparent 70%)`,
        filter: "blur(60px)",
        pointerEvents: "none"
      } }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "10px", animation: "pl-fade 0.4s ease" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { style: {
          width: "36px",
          height: "36px",
          borderRadius: "10px",
          background: `linear-gradient(135deg, ${accent}, ${alpha(accent, 0.6)})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "16px",
          fontWeight: "800",
          color: "#fff",
          animation: type === "pulse" ? `pl-pulse 1.5s ease infinite` : "none"
        }, children: logo[0] }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { style: { fontSize: "20px", fontWeight: "800", color: "#fff", letterSpacing: "-0.5px" }, children: logo })
      ] }),
      type === "spinner" && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { style: { position: "relative", width: "56px", height: "56px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("svg", { width: "56", height: "56", viewBox: "0 0 56 56", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
            "circle",
            {
              cx: "28",
              cy: "28",
              r: "22",
              fill: "none",
              stroke: alpha(accent, 0.12),
              strokeWidth: "4"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
            "circle",
            {
              cx: "28",
              cy: "28",
              r: "22",
              fill: "none",
              stroke: accent,
              strokeWidth: "4",
              strokeLinecap: "round",
              strokeDasharray: "34.8 104.4",
              style: { transformOrigin: "center", animation: "pl-spin 0.9s linear infinite" }
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("span", { style: {
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "11px",
          fontWeight: "700",
          color: accent
        }, children: [
          Math.round(progress),
          "%"
        ] })
      ] }),
      type === "dots" && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { style: { display: "flex", gap: "10px", alignItems: "center" }, children: [0, 1, 2].map((i) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { style: {
        width: "12px",
        height: "12px",
        borderRadius: "50%",
        background: accent,
        animation: `pl-dot 1.2s ease infinite`,
        animationDelay: `${i * 0.2}s`
      } }, i)) }),
      type === "pulse" && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { style: { position: "relative", width: "56px", height: "56px" }, children: [
        [0, 1].map((i) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { style: {
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          background: alpha(accent, 0.3),
          animation: `pl-pulse 1.5s ease infinite`,
          animationDelay: `${i * 0.4}s`
        } }, i)),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { style: {
          position: "absolute",
          inset: "30%",
          borderRadius: "50%",
          background: accent
        } })
      ] }),
      type === "ring" && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { style: {
        width: "52px",
        height: "52px",
        borderRadius: "50%",
        border: `4px solid ${alpha(accent, 0.15)}`,
        borderTop: `4px solid ${accent}`,
        borderRight: `4px solid ${accent}`,
        animation: "pl-spin 0.9s linear infinite"
      } }),
      type === "bar" && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { style: { width: "200px", display: "flex", flexDirection: "column", gap: "8px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { style: {
          width: "100%",
          height: "4px",
          background: alpha(accent, 0.15),
          borderRadius: "2px",
          overflow: "hidden"
        }, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { style: {
          height: "100%",
          width: `${progress}%`,
          borderRadius: "2px",
          background: `linear-gradient(90deg, ${accent}, ${alpha(accent, 0.6)}, ${accent})`,
          backgroundSize: "200% 100%",
          animation: "pl-bar 1.2s linear infinite",
          transition: "width 0.03s linear"
        } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { style: {
          display: "flex",
          justifyContent: "space-between",
          fontSize: "11px",
          color: "rgba(255,255,255,0.3)"
        }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { children: loadingText }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("span", { children: [
            Math.round(progress),
            "%"
          ] })
        ] }),
        subText && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { style: { fontSize: "12px", color: "rgba(255,255,255,0.18)", margin: "4px 0 0", textAlign: "center" }, children: subText })
      ] }),
      type !== "bar" && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { style: { textAlign: "center" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { style: { fontSize: "13px", color: "rgba(255,255,255,0.3)", margin: "0 0 4px" }, children: loadingText }),
        subText && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { style: { fontSize: "12px", color: "rgba(255,255,255,0.15)", margin: 0 }, children: subText })
      ] })
    ] })
  ] });
};

// src/components/PricingCard/PricingCard.tsx
var import_jsx_runtime19 = require("react/jsx-runtime");
var PricingCard = ({
  planName = "Pro Plan",
  description = "For teams that need more power.",
  price = 29,
  currency = "$",
  period = "per month",
  badgeText = "Most Popular",
  ctaText = "Get Started",
  accent = "#6366f1",
  bg = "#0f172a",
  radius = "20px",
  features = [
    "Unlimited projects",
    "Priority support",
    "Advanced analytics",
    "Custom integrations",
    "Team collaboration"
  ],
  onCtaClick = () => {
  }
}) => {
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${op})`;
  };
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { style: {
    background: bg,
    borderRadius: radius,
    padding: "28px 24px",
    width: "300px",
    color: "#fff",
    fontFamily: "system-ui, sans-serif",
    boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
    border: `1px solid ${alpha(accent, 0.25)}`,
    position: "relative",
    overflow: "hidden"
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { style: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "3px",
      background: `linear-gradient(90deg, ${accent}, ${alpha(accent, 0.3)})`
    } }),
    badgeText && /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      padding: "4px 12px",
      borderRadius: "100px",
      marginBottom: "14px",
      background: alpha(accent, 0.12),
      border: `1px solid ${alpha(accent, 0.3)}`,
      fontSize: "11px",
      fontWeight: "700",
      color: accent,
      letterSpacing: "0.5px",
      textTransform: "uppercase"
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { style: { width: 6, height: 6, borderRadius: "50%", background: accent } }),
      badgeText
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { style: { fontSize: "20px", fontWeight: "800", marginBottom: "4px" }, children: planName }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { style: { fontSize: "13px", color: "rgba(255,255,255,0.45)", marginBottom: "20px", lineHeight: 1.5 }, children: description }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { style: { display: "flex", alignItems: "flex-end", gap: "3px", marginBottom: "4px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { style: { fontSize: "18px", fontWeight: "700", color: "rgba(255,255,255,0.5)", lineHeight: 2 }, children: currency }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { style: { fontSize: "52px", fontWeight: "800", color: "#fff", lineHeight: 1 }, children: Math.round(price) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { style: { fontSize: "12px", color: "rgba(255,255,255,0.35)", marginBottom: "20px" }, children: period }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { style: { height: "1px", background: "rgba(255,255,255,0.07)", marginBottom: "16px" } }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("ul", { style: { listStyle: "none", padding: 0, margin: "0 0 22px", display: "flex", flexDirection: "column", gap: "10px" }, children: features.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("li", { style: { display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "rgba(255,255,255,0.75)" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { style: {
        width: "18px",
        height: "18px",
        borderRadius: "50%",
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: alpha(accent, 0.18),
        border: `1px solid ${alpha(accent, 0.4)}`
      }, children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        "svg",
        {
          width: "10",
          height: "10",
          viewBox: "0 0 12 12",
          fill: "none",
          stroke: "#fff",
          strokeWidth: "2",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("polyline", { points: "1.5,6 4.5,9 10.5,3" })
        }
      ) }),
      f
    ] }, i)) }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
      "button",
      {
        onClick: onCtaClick,
        style: {
          width: "100%",
          padding: "13px",
          borderRadius: "12px",
          border: "none",
          background: `linear-gradient(135deg, ${accent}, ${alpha(accent, 0.7)})`,
          color: "#fff",
          fontSize: "14px",
          fontWeight: "700",
          cursor: "pointer",
          letterSpacing: "0.2px",
          fontFamily: "system-ui, sans-serif"
        },
        onMouseEnter: (e) => e.currentTarget.style.opacity = "0.88",
        onMouseLeave: (e) => e.currentTarget.style.opacity = "1",
        children: ctaText
      }
    )
  ] });
};

// src/components/ProgressBar/ProgressBar.tsx
var import_react18 = __toESM(require("react"));
var import_jsx_runtime20 = require("react/jsx-runtime");
var ProgressBar = ({
  label = "Progress",
  percentage = 75,
  accent = "#6366f1",
  bg = "#ffffff",
  height = 12,
  showLabel = true,
  showPercent = true,
  type = "default",
  // "default" | "striped" | "circular" | "gradient" | "steps"
  steps = 5
  // only for type="steps"
}) => {
  const [filled, setFilled] = (0, import_react18.useState)(0);
  const [visible, setVisible] = (0, import_react18.useState)(false);
  const ref = (0, import_react18.useRef)(null);
  (0, import_react18.useEffect)(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  (0, import_react18.useEffect)(() => {
    if (!visible) return;
    const duration = 1200;
    const start = performance.now();
    const target = Math.min(100, Math.max(0, percentage));
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setFilled(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [visible, percentage]);
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${op})`;
  };
  const uid = (accent + label + type).replace(/[^a-z0-9]/gi, "x");
  const badgeColor = filled >= 80 ? "#16a34a" : filled >= 50 ? "#d97706" : "#dc2626";
  const badgeBg = filled >= 80 ? "#dcfce7" : filled >= 50 ? "#fef3c7" : "#fee2e2";
  const wrapStyle = {
    fontFamily: "'Sora', sans-serif",
    background: bg,
    borderRadius: "14px",
    padding: "20px 22px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    border: "1px solid rgba(0,0,0,0.07)",
    boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(16px)",
    transition: "opacity 0.45s ease, transform 0.45s ease"
  };
  const rowStyle = { display: "flex", justifyContent: "space-between", alignItems: "center" };
  const labelEl = showLabel && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { style: { fontSize: "0.85rem", fontWeight: 600, color: "#334155" }, children: label });
  const badgeEl = showPercent && /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("span", { style: {
    fontSize: "0.72rem",
    fontWeight: 700,
    color: badgeColor,
    background: badgeBg,
    padding: "3px 10px",
    borderRadius: "999px",
    transition: "color 0.4s,background 0.4s",
    fontVariantNumeric: "tabular-nums"
  }, children: [
    filled,
    "%"
  ] });
  if (type === "default") return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("style", { children: `
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&display=swap');
        @keyframes pb-pulse-${uid} {
          0%,100%{opacity:.9;transform:translateY(-50%) scale(1)}
          50%{opacity:.4;transform:translateY(-50%) scale(1.5)}
        }
      ` }),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { ref, style: wrapStyle, children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { style: rowStyle, children: [
        labelEl,
        badgeEl
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { style: { width: "100%", height, borderRadius: "999px", background: "#f1f5f9", overflow: "hidden", position: "relative" }, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { style: {
        height: "100%",
        width: `${filled}%`,
        borderRadius: "999px",
        background: `linear-gradient(90deg,${alpha(accent, 0.7)},${accent})`,
        boxShadow: `0 0 10px ${alpha(accent, 0.35)}`,
        position: "relative",
        transition: "width 0.05s linear"
      }, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { style: {
        position: "absolute",
        right: 0,
        top: "50%",
        width: height + 4,
        height: height + 4,
        borderRadius: "50%",
        background: accent,
        boxShadow: `0 0 8px 2px ${alpha(accent, 0.5)}`,
        animation: `pb-pulse-${uid} 1.5s ease-in-out infinite`
      } }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { style: rowStyle, children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { style: { fontSize: "0.7rem", color: "#94a3b8" }, children: filled < 100 ? `${filled} of 100 completed` : "Completed \u2713" }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { style: { fontSize: "0.7rem", color: "#94a3b8" }, children: filled >= 80 ? "Almost there!" : filled >= 50 ? "Halfway done" : "Just started" })
      ] })
    ] })
  ] });
  if (type === "striped") return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("style", { children: `
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&display=swap');
        @keyframes pb-stripe-${uid} { from{background-position:0 0} to{background-position:32px 0} }
        @keyframes pb-pulse-${uid} {
          0%,100%{opacity:.9;transform:translateY(-50%) scale(1)}
          50%{opacity:.4;transform:translateY(-50%) scale(1.5)}
        }
      ` }),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { ref, style: wrapStyle, children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { style: rowStyle, children: [
        labelEl,
        badgeEl
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { style: { width: "100%", height, borderRadius: "999px", background: "#f1f5f9", overflow: "hidden", position: "relative" }, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { style: {
        height: "100%",
        width: `${filled}%`,
        borderRadius: "999px",
        background: `linear-gradient(90deg,${alpha(accent, 0.7)},${accent})`,
        boxShadow: `0 0 10px ${alpha(accent, 0.35)}`,
        position: "relative",
        transition: "width 0.05s linear"
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { style: {
          position: "absolute",
          inset: 0,
          borderRadius: "999px",
          background: "repeating-linear-gradient(45deg,transparent,transparent 8px,rgba(255,255,255,0.18) 8px,rgba(255,255,255,0.18) 16px)",
          animation: `pb-stripe-${uid} 0.7s linear infinite`
        } }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { style: {
          position: "absolute",
          right: 0,
          top: "50%",
          width: height + 4,
          height: height + 4,
          borderRadius: "50%",
          background: accent,
          boxShadow: `0 0 8px 2px ${alpha(accent, 0.5)}`,
          animation: `pb-pulse-${uid} 1.5s ease-in-out infinite`
        } })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { style: rowStyle, children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { style: { fontSize: "0.7rem", color: "#94a3b8" }, children: filled < 100 ? `${filled} of 100 completed` : "Completed \u2713" }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { style: { fontSize: "0.7rem", color: "#94a3b8" }, children: filled >= 80 ? "Almost there!" : filled >= 50 ? "Halfway done" : "Just started" })
      ] })
    ] })
  ] });
  if (type === "circular") {
    const r = 54;
    const cx = 70;
    const cy = 70;
    const circ = 2 * Math.PI * r;
    const offset = circ - filled / 100 * circ;
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("style", { children: `
          @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&display=swap');
          @keyframes pb-spin-${uid} { from{stroke-dashoffset:${circ}} to{stroke-dashoffset:${offset}} }
        ` }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { ref, style: { ...wrapStyle, alignItems: "center", gap: 16 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("svg", { width: "140", height: "140", viewBox: "0 0 140 140", children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("circle", { cx, cy, r, fill: "none", stroke: "#f1f5f9", strokeWidth: "10" }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
            "circle",
            {
              cx,
              cy,
              r,
              fill: "none",
              stroke: accent,
              strokeWidth: "10",
              strokeLinecap: "round",
              strokeDasharray: circ,
              strokeDashoffset: offset,
              transform: `rotate(-90 ${cx} ${cy})`,
              style: { transition: "stroke-dashoffset 0.05s linear", filter: `drop-shadow(0 0 6px ${alpha(accent, 0.5)})` }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
            "text",
            {
              x: cx,
              y: cy - 8,
              textAnchor: "middle",
              dominantBaseline: "middle",
              style: { fontFamily: "'Sora',sans-serif", fontSize: "1.5rem", fontWeight: 800, fill: "#0f172a" },
              children: [
                filled,
                "%"
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
            "text",
            {
              x: cx,
              y: cy + 14,
              textAnchor: "middle",
              dominantBaseline: "middle",
              style: { fontFamily: "'Sora',sans-serif", fontSize: "0.68rem", fontWeight: 600, fill: "#94a3b8", letterSpacing: "0.05em" },
              children: filled >= 80 ? "GREAT" : filled >= 50 ? "GOOD" : "LOW"
            }
          )
        ] }),
        showLabel && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { style: { fontSize: "0.85rem", fontWeight: 600, color: "#334155" }, children: label })
      ] })
    ] });
  }
  if (type === "gradient") {
    const colors = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#6366f1"];
    const gradStr = colors.map((c, i) => `${c} ${i * 25}%`).join(",");
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("style", { children: `
          @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&display=swap');
          @keyframes pb-pulse-${uid} {
            0%,100%{opacity:.9;transform:translateY(-50%) scale(1)}
            50%{opacity:.4;transform:translateY(-50%) scale(1.5)}
          }
        ` }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { ref, style: wrapStyle, children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { style: rowStyle, children: [
          labelEl,
          badgeEl
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { style: { width: "100%", height, borderRadius: "999px", background: "#f1f5f9", overflow: "hidden", position: "relative" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { style: { position: "absolute", inset: 0, background: `linear-gradient(90deg,${gradStr})`, opacity: 0.15 } }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { style: {
            height: "100%",
            width: `${filled}%`,
            borderRadius: "999px",
            background: `linear-gradient(90deg,${gradStr})`,
            transition: "width 0.05s linear",
            position: "relative"
          }, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { style: {
            position: "absolute",
            right: 0,
            top: "50%",
            width: height + 4,
            height: height + 4,
            borderRadius: "50%",
            background: "#fff",
            border: `2px solid ${accent}`,
            animation: `pb-pulse-${uid} 1.5s ease-in-out infinite`
          } }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { style: rowStyle, children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { style: { fontSize: "0.7rem", color: "#94a3b8" }, children: filled < 100 ? `${filled} of 100` : "Completed \u2713" }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { style: { fontSize: "0.7rem", color: "#94a3b8" }, children: filled >= 80 ? "Almost there!" : filled >= 50 ? "Halfway done" : "Just started" })
        ] })
      ] })
    ] });
  }
  if (type === "steps") {
    const completedSteps = Math.round(filled / 100 * steps);
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("style", { children: `
          @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&display=swap');
          @keyframes pb-popin-${uid} {
            from{transform:scale(0.5);opacity:0}
            to{transform:scale(1);opacity:1}
          }
        ` }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { ref, style: wrapStyle, children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { style: rowStyle, children: [
          labelEl,
          badgeEl
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { style: { display: "flex", alignItems: "center", gap: 0 }, children: Array.from({ length: steps }, (_, i) => {
          const done = i < completedSteps;
          const active = i === completedSteps - 1;
          return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_react18.default.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { style: {
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: done ? accent : "#f1f5f9",
              border: active ? `2px solid ${accent}` : done ? "none" : "2px solid #e2e8f0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              boxShadow: active ? `0 0 12px ${alpha(accent, 0.4)}` : "none",
              transition: "background 0.3s,box-shadow 0.3s",
              animation: done ? `pb-popin-${uid} 0.3s ease ${i * 0.08}s both` : "none"
            }, children: done ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("path", { d: "M2.5 7l3.5 3.5 5.5-6", stroke: "#fff", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }) }) : /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { style: { fontSize: "0.7rem", fontWeight: 700, color: "#cbd5e1" }, children: i + 1 }) }),
            i < steps - 1 && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { style: {
              flex: 1,
              height: 3,
              borderRadius: "999px",
              background: i < completedSteps - 1 ? accent : "#f1f5f9",
              transition: "background 0.3s"
            } })
          ] }, i);
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { style: rowStyle, children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("span", { style: { fontSize: "0.7rem", color: "#94a3b8" }, children: [
            "Step ",
            completedSteps,
            " of ",
            steps
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { style: { fontSize: "0.7rem", color: "#94a3b8" }, children: filled >= 80 ? "Almost there!" : filled >= 50 ? "Halfway done" : "Just started" })
        ] })
      ] })
    ] });
  }
  return null;
};

// src/components/RatingStars/RatingStars.tsx
var import_react19 = require("react");
var import_jsx_runtime21 = require("react/jsx-runtime");
var RatingStars = ({
  defaultRating = 0,
  total = 5,
  size = 32,
  allowHalf = true,
  showLabel = true,
  showCount = true,
  reviewCount = 0,
  readOnly = false,
  accent = "#f59e0b",
  bg = "#0f172a",
  radius = "14px",
  onChange = (rating) => {
  }
}) => {
  const [rating, setRating] = (0, import_react19.useState)(defaultRating);
  const [hovered, setHovered] = (0, import_react19.useState)(0);
  const labels = ["", "Terrible", "Bad", "Okay", "Good", "Excellent"];
  const halfLabels = { 0.5: "Awful", 1: "Terrible", 1.5: "Very Bad", 2: "Bad", 2.5: "Below Average", 3: "Okay", 3.5: "Above Average", 4: "Good", 4.5: "Great", 5: "Excellent" };
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${op})`;
  };
  const active = hovered || rating;
  const handleMouseMove = (e, i) => {
    if (readOnly) return;
    if (allowHalf) {
      const rect = e.currentTarget.getBoundingClientRect();
      const half = e.clientX - rect.left < rect.width / 2;
      setHovered(half ? i - 0.5 : i);
    } else {
      setHovered(i);
    }
  };
  const handleClick = (e, i) => {
    if (readOnly) return;
    let val;
    if (allowHalf) {
      const rect = e.currentTarget.getBoundingClientRect();
      val = e.clientX - rect.left < rect.width / 2 ? i - 0.5 : i;
    } else {
      val = i;
    }
    setRating(val);
    onChange(val);
  };
  const StarIcon = ({ index }) => {
    const fill = active >= index ? "full" : active >= index - 0.5 ? "half" : "empty";
    const id = `half-${index}`;
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
      "svg",
      {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        style: { cursor: readOnly ? "default" : "pointer", transition: "transform 0.1s", flexShrink: 0 },
        onMouseMove: (e) => handleMouseMove(e, index),
        onMouseLeave: () => !readOnly && setHovered(0),
        onClick: (e) => handleClick(e, index),
        onMouseEnter: (e) => {
          if (!readOnly) e.currentTarget.style.transform = "scale(1.15)";
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("linearGradient", { id, children: [
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("stop", { offset: "50%", stopColor: accent }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("stop", { offset: "50%", stopColor: "transparent" })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
            "polygon",
            {
              points: "12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26",
              fill: fill === "full" ? accent : fill === "half" ? `url(#${id})` : "transparent",
              stroke: fill === "empty" ? "rgba(255,255,255,0.15)" : accent,
              strokeWidth: "1.5"
            }
          )
        ]
      }
    );
  };
  return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { style: {
    background: bg,
    borderRadius: radius,
    padding: "20px 22px",
    display: "inline-flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px",
    fontFamily: "system-ui, sans-serif",
    border: "1px solid rgba(255,255,255,0.07)",
    boxShadow: "0 10px 40px rgba(0,0,0,0.4)"
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { style: { display: "flex", gap: "4px", alignItems: "center" }, children: Array.from({ length: total }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(StarIcon, { index: i + 1 }, i + 1)) }),
    showLabel && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { style: {
      fontSize: "14px",
      fontWeight: "700",
      minHeight: "20px",
      color: active > 0 ? accent : "rgba(255,255,255,0.2)",
      transition: "color 0.2s"
    }, children: active > 0 ? allowHalf ? halfLabels[active] : labels[Math.round(active)] : readOnly ? "Not rated" : "Rate this" }),
    (rating > 0 || readOnly) && showCount && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { style: {
        fontSize: "28px",
        fontWeight: "800",
        color: "#fff",
        lineHeight: 1
      }, children: rating.toFixed(1) }),
      /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { style: { display: "flex", gap: "1px", marginBottom: "3px" }, children: Array.from({ length: total }, (_, i) => {
          const fill = rating >= i + 1 ? "full" : rating >= i + 0.5 ? "half" : "empty";
          const gid = `sm-${i}`;
          return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("svg", { width: "12", height: "12", viewBox: "0 0 24 24", children: [
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("linearGradient", { id: gid, children: [
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("stop", { offset: "50%", stopColor: accent }),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("stop", { offset: "50%", stopColor: "transparent" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
              "polygon",
              {
                points: "12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26",
                fill: fill === "full" ? accent : fill === "half" ? `url(#${gid})` : "transparent",
                stroke: fill === "empty" ? "rgba(255,255,255,0.15)" : accent,
                strokeWidth: "1.5"
              }
            )
          ] }, i);
        }) }),
        reviewCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("span", { style: { fontSize: "11px", color: "rgba(255,255,255,0.3)" }, children: [
          reviewCount.toLocaleString(),
          " reviews"
        ] })
      ] })
    ] }),
    !readOnly && rating === 0 && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { style: { fontSize: "11px", color: "rgba(255,255,255,0.2)", margin: 0 }, children: allowHalf ? "Hover to rate \u2022 Half stars supported" : "Click to rate" })
  ] });
};

// src/components/ReviewCard/ReviewCard.tsx
var import_jsx_runtime22 = require("react/jsx-runtime");
var ReviewCard = ({
  avatar = "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=800&q=80",
  name = "John Doe",
  rating = 4,
  review = "This product is fantastic! It exceeded my expectations in every way.",
  date = "2 days ago",
  accent = "#6366f1",
  bg = "#0f172a",
  onProfileClick = () => {
  }
}) => {
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return "rgba(" + r + "," + g + "," + b + "," + op + ")";
  };
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { style: { background: bg, borderRadius: "16px", padding: "16px", width: "320px", fontFamily: "system-ui,sans-serif", border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 4px 16px rgba(0,0,0,0.3)" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("img", { src: avatar, alt: name, onClick: onProfileClick, style: { width: "40px", height: "40px", borderRadius: "50%", cursor: "pointer" } }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: "2px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { style: { fontSize: "14px", fontWeight: "700", color: "#fff" }, children: name }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { style: { display: "flex", alignItems: "center", gap: "4px" }, children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: i < rating ? accent : "rgba(255,255,255,0.15)", stroke: "none", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("path", { d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" }) }, i)) })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { style: { fontSize: "13px", color: "rgba(255,255,255,0.7)", lineHeight: 1.5, marginBottom: "12px" }, children: review }),
    /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { style: { fontSize: "11px", color: "rgba(255,255,255,0.4)" }, children: date })
  ] });
};

// src/components/Sidebar/Sidebar.tsx
var import_react20 = require("react");
var import_jsx_runtime23 = require("react/jsx-runtime");
var Sidebar = ({
  logo = "VectorUI",
  accent = "#6366f1",
  bg = "#0f172a",
  items = [
    {
      label: "Dashboard",
      icon: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
      component: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { style: { padding: "24px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("h2", { style: { color: "#fff", fontSize: "20px", fontWeight: "700", marginBottom: "8px" }, children: "Dashboard" }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { style: { color: "rgba(255,255,255,0.4)", fontSize: "14px" }, children: "Welcome to your dashboard overview." })
      ] })
    },
    {
      label: "Analytics",
      icon: "M18 20V10M12 20V4M6 20v-6",
      component: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { style: { padding: "24px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("h2", { style: { color: "#fff", fontSize: "20px", fontWeight: "700", marginBottom: "8px" }, children: "Analytics" }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { style: { color: "rgba(255,255,255,0.4)", fontSize: "14px" }, children: "View your stats and performance here." })
      ] })
    },
    {
      label: "Users",
      icon: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",
      component: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { style: { padding: "24px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("h2", { style: { color: "#fff", fontSize: "20px", fontWeight: "700", marginBottom: "8px" }, children: "Users" }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { style: { color: "rgba(255,255,255,0.4)", fontSize: "14px" }, children: "Manage your users and permissions." })
      ] })
    },
    {
      label: "Settings",
      icon: "M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z",
      component: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { style: { padding: "24px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("h2", { style: { color: "#fff", fontSize: "20px", fontWeight: "700", marginBottom: "8px" }, children: "Settings" }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { style: { color: "rgba(255,255,255,0.4)", fontSize: "14px" }, children: "Configure your preferences here." })
      ] })
    }
  ]
}) => {
  const [active, setActive] = (0, import_react20.useState)(0);
  const [collapsed, setCollapsed] = (0, import_react20.useState)(false);
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${op})`;
  };
  const activeItem = items[active];
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { style: {
    display: "flex",
    height: "480px",
    fontFamily: "system-ui, sans-serif",
    borderRadius: "16px",
    overflow: "hidden",
    border: "1px solid rgba(255,255,255,0.07)"
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { style: {
      width: collapsed ? "60px" : "200px",
      background: bg,
      borderRight: "1px solid rgba(255,255,255,0.06)",
      display: "flex",
      flexDirection: "column",
      transition: "width 0.25s ease",
      flexShrink: 0,
      overflow: "hidden"
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { style: {
        height: "56px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: collapsed ? "0 14px" : "0 16px",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        overflow: "hidden",
        flexShrink: 0
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { style: {
          width: "28px",
          height: "28px",
          borderRadius: "8px",
          flexShrink: 0,
          background: `linear-gradient(135deg, ${accent}, ${alpha(accent, 0.6)})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "13px",
          fontWeight: "800",
          color: "#fff"
        }, children: logo[0] }),
        !collapsed && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { style: { fontSize: "14px", fontWeight: "800", color: "#fff", whiteSpace: "nowrap" }, children: logo })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("nav", { style: { flex: 1, padding: "10px 8px", display: "flex", flexDirection: "column", gap: "3px", overflowY: "auto" }, children: items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
        "button",
        {
          onClick: () => setActive(i),
          title: collapsed ? item.label : "",
          style: {
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: collapsed ? "9px 0" : "9px 12px",
            justifyContent: collapsed ? "center" : "flex-start",
            borderRadius: "10px",
            border: "none",
            cursor: "pointer",
            transition: "all 0.2s",
            fontFamily: "inherit",
            width: "100%",
            background: active === i ? alpha(accent, 0.12) : "transparent",
            color: active === i ? accent : "rgba(255,255,255,0.45)",
            borderLeft: active === i ? `2px solid ${accent}` : "2px solid transparent"
          },
          onMouseEnter: (e) => {
            if (active !== i) {
              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
              e.currentTarget.style.color = "rgba(255,255,255,0.8)";
            }
          },
          onMouseLeave: (e) => {
            if (active !== i) {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "rgba(255,255,255,0.45)";
            }
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
              "svg",
              {
                width: "16",
                height: "16",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                style: { flexShrink: 0 },
                children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("path", { d: item.icon })
              }
            ),
            !collapsed && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { style: { fontSize: "13px", fontWeight: active === i ? "700" : "500", whiteSpace: "nowrap" }, children: item.label })
          ]
        },
        i
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { style: { padding: "8px", borderTop: "1px solid rgba(255,255,255,0.05)" }, children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
        "button",
        {
          onClick: () => setCollapsed((c) => !c),
          style: {
            width: "100%",
            padding: "8px",
            borderRadius: "9px",
            border: "none",
            background: "rgba(255,255,255,0.04)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "rgba(255,255,255,0.3)",
            transition: "all 0.2s"
          },
          onMouseEnter: (e) => e.currentTarget.style.color = "rgba(255,255,255,0.7)",
          onMouseLeave: (e) => e.currentTarget.style.color = "rgba(255,255,255,0.3)",
          children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
            "svg",
            {
              width: "15",
              height: "15",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("path", { d: collapsed ? "M9 18l6-6-6-6" : "M15 18l-6-6 6-6" })
            }
          )
        }
      ) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { style: {
      flex: 1,
      background: "rgba(255,255,255,0.02)",
      overflow: "auto"
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { style: {
        height: "56px",
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        gap: "10px"
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { style: {
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          background: accent
        } }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { style: { fontSize: "14px", fontWeight: "700", color: "#fff" }, children: activeItem?.label })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { style: { color: "#fff" }, children: activeItem?.component })
    ] })
  ] });
};

// src/components/StatCard/StatCard.tsx
var import_react21 = require("react");
var import_jsx_runtime24 = require("react/jsx-runtime");
var StatCard = ({
  title = "Active Users",
  value = "128K",
  numericValue = 128e3,
  change = "+12.4%",
  isPositive = true,
  icon = "\u{1F465}",
  bg = "#ffffff",
  accent = "#3b82f6",
  radius = "16px",
  showBadge = true,
  showIcon = true,
  barPercent = 68
}) => {
  const [count, setCount] = (0, import_react21.useState)(0);
  const [barWidth, setBarWidth] = (0, import_react21.useState)(0);
  const [visible, setVisible] = (0, import_react21.useState)(false);
  const [entered, setEntered] = (0, import_react21.useState)(false);
  const ref = (0, import_react21.useRef)(null);
  (0, import_react21.useEffect)(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  (0, import_react21.useEffect)(() => {
    if (!visible) return;
    setEntered(true);
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * numericValue));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [visible, numericValue]);
  (0, import_react21.useEffect)(() => {
    if (!visible) return;
    const t = setTimeout(() => setBarWidth(barPercent), 200);
    return () => clearTimeout(t);
  }, [visible, barPercent]);
  const formatCount = (n) => {
    if (numericValue >= 1e6) return (n / 1e6).toFixed(1) + "M";
    if (numericValue >= 1e3) return (n / 1e3).toFixed(1) + "K";
    return n.toLocaleString();
  };
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${op})`;
  };
  const uid = accent.replace("#", "sc");
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("style", { children: `
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&display=swap');

        .sc-${uid} {
          font-family: 'Sora', sans-serif;
          background: ${bg};
          border-radius: ${radius};
          padding: 24px;
          display: inline-flex;
          flex-direction: column;
          gap: 14px;
          border: 1px solid rgba(0,0,0,0.07);
          box-shadow: 0 2px 16px rgba(0,0,0,0.06);
          min-width: 200px;
          position: relative;
          overflow: hidden;
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.5s ease, transform 0.5s ease, box-shadow 0.25s ease;
        }

        .sc-${uid}.entered {
          opacity: 1;
          transform: translateY(0);
        }

        .sc-${uid}:hover {
          transform: translateY(-5px) !important;
          box-shadow: 0 16px 40px ${alpha(accent, 0.18)};
        }

        /* Shimmer sweep on mount */
        .sc-${uid}::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(105deg, transparent 40%, ${alpha(accent, 0.08)} 50%, transparent 60%);
          transform: translateX(-100%);
          transition: transform 0s;
        }
        .sc-${uid}.entered::before {
          animation: sc-shimmer-${uid} 0.9s ease 0.3s forwards;
        }
        @keyframes sc-shimmer-${uid} {
          to { transform: translateX(200%); }
        }

        /* Pulse ring on icon */
        .sc-icon-${uid} {
          font-size: 1.3rem;
          background: ${alpha(accent, 0.1)};
          width: 42px;
          height: 42px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }
        .sc-icon-${uid}::after {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 14px;
          border: 2px solid ${alpha(accent, 0.25)};
          animation: sc-pulse-${uid} 2s ease-in-out infinite;
        }
        @keyframes sc-pulse-${uid} {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50%       { transform: scale(1.12); opacity: 0; }
        }

        .sc-top-${uid} {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .sc-badge-up-${uid} {
          font-size: 0.72rem;
          font-weight: 700;
          color: #16a34a;
          background: #dcfce7;
          padding: 3px 10px;
          border-radius: 999px;
          letter-spacing: 0.02em;
          animation: sc-badgepop-${uid} 0.4s cubic-bezier(.34,1.56,.64,1) 0.6s both;
        }
        .sc-badge-down-${uid} {
          font-size: 0.72rem;
          font-weight: 700;
          color: #dc2626;
          background: #fee2e2;
          padding: 3px 10px;
          border-radius: 999px;
          letter-spacing: 0.02em;
          animation: sc-badgepop-${uid} 0.4s cubic-bezier(.34,1.56,.64,1) 0.6s both;
        }
        @keyframes sc-badgepop-${uid} {
          from { transform: scale(0.5); opacity: 0; }
          to   { transform: scale(1);   opacity: 1; }
        }

        .sc-value-${uid} {
          font-size: 2rem;
          font-weight: 800;
          color: #0f172a;
          line-height: 1;
          font-variant-numeric: tabular-nums;
        }

        .sc-label-${uid} {
          font-size: 0.78rem;
          font-weight: 600;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 0.07em;
        }

        .sc-track-${uid} {
          height: 5px;
          border-radius: 999px;
          background: rgba(0,0,0,0.06);
          overflow: hidden;
        }
        .sc-fill-${uid} {
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, ${alpha(accent, 0.5)}, ${accent});
          width: 0%;
          transition: width 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.4s;
          box-shadow: 0 0 8px ${alpha(accent, 0.5)};
        }
      ` }),
    /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
      "div",
      {
        ref,
        className: `sc-${uid}${entered ? " entered" : ""}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: `sc-top-${uid}`, children: [
            showIcon && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: `sc-icon-${uid}`, children: icon }),
            showBadge && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("span", { className: isPositive ? `sc-badge-up-${uid}` : `sc-badge-down-${uid}`, children: [
              isPositive ? "\u25B2" : "\u25BC",
              " ",
              change
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: `sc-value-${uid}`, children: visible ? formatCount(count) : "0" }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: `sc-label-${uid}`, children: title }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: `sc-track-${uid}`, children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
            "div",
            {
              className: `sc-fill-${uid}`,
              style: { width: `${barWidth}%` }
            }
          ) })
        ]
      }
    )
  ] });
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AnimatedButton,
  AnimatedForm,
  AvatarCard,
  Button,
  Card,
  Charts,
  ColorPicker,
  EcommerceCard,
  FileUpload,
  Footer,
  ImageCard,
  ImageSlider,
  InvoiceCard,
  Loader,
  Navbar,
  NotificationToast,
  OTPInput,
  PageLoader,
  PricingCard,
  ProgressBar,
  RatingStars,
  ReviewCard,
  Sidebar,
  StatCard
});
