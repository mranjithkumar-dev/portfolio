/* @ds-bundle: {"format":4,"namespace":"PortfolioDesignSystem_a1073b","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"ICONS","sourcePath":"components/core/iconData.js"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Card","sourcePath":"components/layout/Card.jsx"},{"name":"Frame","sourcePath":"components/layout/Frame.jsx"},{"name":"ProjectCard","sourcePath":"components/layout/ProjectCard.jsx"},{"name":"SectionHeading","sourcePath":"components/layout/SectionHeading.jsx"},{"name":"Logo","sourcePath":"components/navigation/Logo.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"cc3d08d6a50e","components/core/Button.jsx":"cddb2da1995f","components/core/Eyebrow.jsx":"93eafc3f6140","components/core/Icon.jsx":"ed6fb4e8f4fe","components/core/IconButton.jsx":"f21a168945c2","components/core/Tag.jsx":"3604489f1835","components/core/iconData.js":"19dc8d68e706","components/forms/Input.jsx":"baf6d1acc995","components/layout/Card.jsx":"1e12d37dc99e","components/layout/Frame.jsx":"ea098389da57","components/layout/ProjectCard.jsx":"862c577eeac0","components/layout/SectionHeading.jsx":"41a5352c39e8","components/navigation/Logo.jsx":"86c525bf3a07","components/navigation/NavBar.jsx":"b91d65e9281d","components/navigation/Tabs.jsx":"ac33adcfc242","ui_kits/portfolio/About.jsx":"fc61a10fe6b5","ui_kits/portfolio/Contact.jsx":"683fc1ef8660","ui_kits/portfolio/Experience.jsx":"a78ef4115a23","ui_kits/portfolio/Hero.jsx":"b29bcba2d34b","ui_kits/portfolio/Projects.jsx":"735c73c0e781","ui_kits/portfolio/Skills.jsx":"69f90f4fb3d1"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.PortfolioDesignSystem_a1073b = window.PortfolioDesignSystem_a1073b || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function Badge({
  leading,
  highlight,
  children,
  tone = 'neutral',
  style
}) {
  const tones = {
    neutral: {
      background: 'var(--surface-1)',
      border: '1px solid var(--border-subtle)',
      color: 'var(--text-strong)'
    },
    brand: {
      background: 'rgba(192,77,239,.14)',
      border: '1px solid rgba(192,77,239,.4)',
      color: 'var(--lav-100)'
    },
    success: {
      background: 'rgba(94,230,168,.1)',
      border: '1px solid rgba(94,230,168,.35)',
      color: 'var(--success)'
    }
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 32,
      padding: '0 14px',
      borderRadius: 'var(--radius-pill)',
      font: 'var(--fw-medium) 13px/1 var(--font-body)',
      whiteSpace: 'nowrap',
      boxSizing: 'border-box',
      ...tones[tone],
      ...style
    }
  }, tone === 'success' && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: 'currentColor'
    }
  }), leading && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, leading), /*#__PURE__*/React.createElement("span", null, children, highlight && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-accent)'
    }
  }, " ", highlight)));
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function Eyebrow({
  children,
  dot = true,
  color,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      font: 'var(--type-eyebrow)',
      letterSpacing: 'var(--ls-eyebrow)',
      textTransform: 'uppercase',
      whiteSpace: 'nowrap',
      color: color || 'var(--text-subtle)',
      ...style
    }
  }, dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 5,
      height: 5,
      borderRadius: '50%',
      background: 'var(--magenta-500)',
      flexShrink: 0
    }
  }), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function Tag({
  children,
  mono = false,
  active = false,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      height: 26,
      padding: '0 10px',
      borderRadius: 'var(--radius-xs)',
      font: `var(--fw-medium) 12px/1 ${mono ? 'var(--font-mono)' : 'var(--font-body)'}`,
      color: active ? 'var(--lav-100)' : 'var(--text-muted)',
      background: active ? 'rgba(192,77,239,.16)' : 'rgba(255,255,255,.04)',
      border: '1px solid ' + (active ? 'rgba(192,77,239,.45)' : 'var(--border-subtle)'),
      whiteSpace: 'nowrap',
      boxSizing: 'border-box',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/core/iconData.js
try { (() => {
// Lucide v0.460.0 (ISC) — copied programmatically from lucide-static; see assets/icons/
const ICONS = {
  "arrow-right": "<path d=\"M5 12h14\"></path><path d=\"m12 5 7 7-7 7\"></path>",
  "arrow-up-right": "<path d=\"M7 7h10v10\"></path><path d=\"M7 17 17 7\"></path>",
  "briefcase": "<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"></path><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"></rect>",
  "calendar": "<path d=\"M8 2v4\"></path><path d=\"M16 2v4\"></path><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"></rect><path d=\"M3 10h18\"></path>",
  "check": "<path d=\"M20 6 9 17l-5-5\"></path>",
  "code-xml": "<path d=\"m18 16 4-4-4-4\"></path><path d=\"m6 8-4 4 4 4\"></path><path d=\"m14.5 4-5 16\"></path>",
  "download": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"></path><polyline points=\"7 10 12 15 17 10\"></polyline><line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\"></line>",
  "dribbble": "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94\"></path><path d=\"M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32\"></path><path d=\"M8.56 2.75c4.37 6 6 9.42 8 17.72\"></path>",
  "external-link": "<path d=\"M15 3h6v6\"></path><path d=\"M10 14 21 3\"></path><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"></path>",
  "github": "<path d=\"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4\"></path><path d=\"M9 18c-4.51 2-5-2-7-2\"></path>",
  "hand": "<path d=\"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2\"></path><path d=\"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2\"></path><path d=\"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8\"></path><path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\"></path>",
  "instagram": "<rect width=\"20\" height=\"20\" x=\"2\" y=\"2\" rx=\"5\" ry=\"5\"></rect><path d=\"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z\"></path><line x1=\"17.5\" x2=\"17.51\" y1=\"6.5\" y2=\"6.5\"></line>",
  "layout-grid": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"></rect><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"></rect><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"></rect><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"></rect>",
  "linkedin": "<path d=\"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z\"></path><rect width=\"4\" height=\"12\" x=\"2\" y=\"9\"></rect><circle cx=\"4\" cy=\"4\" r=\"2\"></circle>",
  "mail": "<rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"></rect><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"></path>",
  "map-pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle>",
  "menu": "<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"></line><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"></line><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"></line>",
  "palette": "<circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"></circle><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"></circle><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"></circle><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"></circle><path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\"></path>",
  "phone": "<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\"></path>",
  "send": "<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\"></path><path d=\"m21.854 2.147-10.94 10.939\"></path>",
  "server": "<rect width=\"20\" height=\"8\" x=\"2\" y=\"2\" rx=\"2\" ry=\"2\"></rect><rect width=\"20\" height=\"8\" x=\"2\" y=\"14\" rx=\"2\" ry=\"2\"></rect><line x1=\"6\" x2=\"6.01\" y1=\"6\" y2=\"6\"></line><line x1=\"6\" x2=\"6.01\" y1=\"18\" y2=\"18\"></line>",
  "smartphone": "<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\"></rect><path d=\"M12 18h.01\"></path>",
  "sparkles": "<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"></path><path d=\"M20 3v4\"></path><path d=\"M22 5h-4\"></path><path d=\"M4 17v2\"></path><path d=\"M5 18H3\"></path>",
  "twitter": "<path d=\"M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z\"></path>",
  "x": "<path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path>",
  "zap": "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\"></path>"
};
Object.assign(__ds_scope, { ICONS });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/iconData.js", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Icon({
  name,
  size = 18,
  strokeWidth = 1.75,
  color = 'currentColor',
  style,
  ...rest
}) {
  const inner = __ds_scope.ICONS[name];
  if (!inner) return null;
  return /*#__PURE__*/React.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    style: {
      flexShrink: 0,
      display: 'block',
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: inner
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: {
    height: 34,
    padding: '0 16px',
    fontSize: 13,
    gap: 10,
    icon: 15
  },
  md: {
    height: 44,
    padding: '0 22px',
    fontSize: 14,
    gap: 12,
    icon: 16
  },
  lg: {
    height: 50,
    padding: '0 28px',
    fontSize: 15,
    gap: 14,
    icon: 17
  }
};
function Button({
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  disabled = false,
  fullWidth = false,
  href,
  onClick,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const s = SIZES[size] || SIZES.md;
  const on = hover && !disabled;
  const v = {
    primary: {
      background: on ? 'var(--gradient-brand-hover)' : 'var(--gradient-brand)',
      color: 'var(--text-on-brand)',
      border: '1px solid transparent',
      boxShadow: on ? 'var(--shadow-glow-brand)' : 'none'
    },
    outline: {
      background: on ? 'var(--surface-3)' : 'var(--bg-frame)',
      color: 'var(--text-strong)',
      border: '1px solid ' + (on ? 'var(--border-strong)' : 'var(--border-default)'),
      boxShadow: 'none'
    },
    ghost: {
      background: on ? 'rgba(255,255,255,.06)' : 'transparent',
      color: on ? 'var(--text-strong)' : 'var(--text-default)',
      border: '1px solid transparent',
      boxShadow: 'none'
    }
  }[variant];
  const Tag = href ? 'a' : 'button';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    onClick: disabled ? undefined : onClick,
    disabled: Tag === 'button' ? disabled : undefined,
    "aria-disabled": disabled || undefined,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    style: {
      display: fullWidth ? 'flex' : 'inline-flex',
      width: fullWidth ? '100%' : undefined,
      alignItems: 'center',
      justifyContent: 'center',
      gap: s.gap,
      height: s.height,
      padding: s.padding,
      borderRadius: 'var(--radius-sm)',
      font: `var(--fw-semibold) ${s.fontSize}px/1 var(--font-body)`,
      textDecoration: 'none',
      whiteSpace: 'nowrap',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      transform: press && !disabled ? 'scale(.98)' : on ? 'translateY(-1px)' : 'none',
      transition: 'all var(--dur-base) var(--ease-out)',
      outline: 'none',
      boxSizing: 'border-box',
      ...v,
      ...style
    }
  }, rest), iconLeft && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconLeft,
    size: s.icon
  }), children, iconRight && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: s.icon
  }));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function IconButton({
  icon,
  label,
  size = 40,
  variant = 'solid',
  href,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const Tag = href ? 'a' : 'button';
  const solid = variant === 'solid';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    onClick: onClick,
    "aria-label": label,
    title: label,
    target: href ? '_blank' : undefined,
    rel: href ? 'noreferrer' : undefined,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: size,
      height: size,
      borderRadius: 'var(--radius-pill)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      padding: 0,
      boxSizing: 'border-box',
      color: 'var(--text-strong)',
      background: solid ? hover ? 'var(--surface-3)' : 'var(--surface-1)' : hover ? 'rgba(255,255,255,.06)' : 'transparent',
      border: '1px solid ' + (hover ? 'var(--border-brand)' : 'var(--border-subtle)'),
      boxShadow: hover ? 'var(--shadow-glow-brand)' : 'none',
      transition: 'all var(--dur-base) var(--ease-out)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: Math.round(size * 0.5),
    strokeWidth: 1.75
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  label,
  hint,
  error,
  multiline = false,
  rows = 5,
  id,
  style,
  inputStyle,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || (label ? 'f-' + String(label).toLowerCase().replace(/\W+/g, '-') : undefined);
  const El = multiline ? 'textarea' : 'input';
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-medium) 13px/1 var(--font-body)',
      color: 'var(--text-default)'
    }
  }, label), /*#__PURE__*/React.createElement(El, _extends({
    id: fid,
    rows: multiline ? rows : undefined,
    onFocus: e => {
      setFocus(true);
      rest.onFocus && rest.onFocus(e);
    },
    onBlur: e => {
      setFocus(false);
      rest.onBlur && rest.onBlur(e);
    }
  }, rest, {
    style: {
      width: '100%',
      boxSizing: 'border-box',
      height: multiline ? 'auto' : 46,
      padding: multiline ? '12px 14px' : '0 14px',
      resize: multiline ? 'vertical' : undefined,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--bg-frame)',
      color: 'var(--text-strong)',
      font: 'var(--fw-regular) 14px/1.5 var(--font-body)',
      border: '1px solid ' + (error ? 'var(--danger)' : focus ? 'var(--violet-400)' : 'var(--border-default)'),
      boxShadow: focus ? 'var(--focus-ring)' : 'none',
      outline: 'none',
      transition: 'all var(--dur-fast) var(--ease-out)',
      ...inputStyle
    }
  })), (error || hint) && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '400 12px/1.3 var(--font-body)',
      color: error ? 'var(--danger)' : 'var(--text-subtle)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/layout/Card.jsx
try { (() => {
function Card({
  children,
  interactive = false,
  padding = 24,
  onClick,
  style
}) {
  const [hover, setHover] = React.useState(false);
  const on = interactive && hover;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      position: 'relative',
      background: 'var(--surface-2)',
      border: '1px solid ' + (on ? 'rgba(177,107,220,.6)' : 'var(--border-subtle)'),
      borderRadius: 'var(--radius-lg)',
      padding,
      boxShadow: on ? 'var(--shadow-lg), var(--shadow-glow-brand)' : 'var(--shadow-md)',
      transform: on ? 'translateY(-3px)' : 'none',
      transition: 'all var(--dur-base) var(--ease-out)',
      cursor: interactive ? 'pointer' : 'default',
      boxSizing: 'border-box',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Card.jsx", error: String((e && e.message) || e) }); }

// components/layout/Frame.jsx
try { (() => {
function Frame({
  children,
  glow = true,
  glowPosition = '72% 55%',
  padding = '0 var(--frame-pad-x)',
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      border: 'var(--frame-border)',
      borderRadius: 'var(--radius-xl)',
      background: 'var(--bg-frame)',
      boxShadow: 'var(--shadow-frame)',
      overflow: 'hidden',
      padding,
      boxSizing: 'border-box',
      ...style
    }
  }, glow && /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      background: `radial-gradient(520px 520px at ${glowPosition}, rgba(60,44,150,.7) 0%, rgba(34,27,80,.45) 40%, rgba(12,2,27,0) 70%)`,
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, children));
}
Object.assign(__ds_scope, { Frame });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Frame.jsx", error: String((e && e.message) || e) }); }

// components/layout/ProjectCard.jsx
try { (() => {
function ProjectCard({
  title,
  description,
  tags = [],
  image,
  imageLabel = 'Project screenshot',
  year,
  href,
  onClick,
  style
}) {
  return /*#__PURE__*/React.createElement(__ds_scope.Card, {
    interactive: true,
    padding: 0,
    onClick: onClick,
    style: {
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '16 / 10',
      background: image ? `center/cover no-repeat url(${image})` : 'radial-gradient(80% 90% at 70% 30%, rgba(115,98,242,.35), rgba(12,2,27,0) 70%), var(--ink-850)',
      borderBottom: '1px solid var(--border-subtle)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      font: '500 12px/1 var(--font-mono)',
      color: 'var(--text-subtle)'
    }
  }, !image && imageLabel), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 22,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      font: 'var(--type-h3)',
      fontSize: 20,
      letterSpacing: 'var(--ls-heading)',
      color: 'var(--text-strong)'
    }
  }, title), /*#__PURE__*/React.createElement("a", {
    href: href || '#',
    onClick: e => {
      if (!href) e.preventDefault();
    },
    "aria-label": 'Open ' + title,
    style: {
      color: 'var(--text-muted)',
      display: 'inline-flex',
      paddingTop: 3
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-up-right",
    size: 18
  }))), description && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--fw-regular) 14px/1.6 var(--font-body)',
      color: 'var(--text-muted)',
      textWrap: 'pretty'
    }
  }, description), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      marginTop: 'auto',
      paddingTop: 4,
      alignItems: 'center'
    }
  }, tags.map(t => /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    key: t,
    mono: true
  }, t)), year && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      font: '500 12px/1 var(--font-mono)',
      color: 'var(--text-subtle)'
    }
  }, year))));
}
Object.assign(__ds_scope, { ProjectCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/ProjectCard.jsx", error: String((e && e.message) || e) }); }

// components/layout/SectionHeading.jsx
try { (() => {
function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      alignItems: align === 'center' ? 'center' : 'flex-start',
      textAlign: align,
      ...style
    }
  }, eyebrow && /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, null, eyebrow), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      font: 'var(--type-h2)',
      letterSpacing: 'var(--ls-heading)',
      color: 'var(--text-strong)',
      textWrap: 'balance'
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: 560,
      font: 'var(--type-body)',
      color: 'var(--text-muted)',
      textWrap: 'pretty'
    }
  }, subtitle));
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Logo.jsx
try { (() => {
function Logo({
  name = 'Devika',
  size = 20,
  href,
  onClick,
  style
}) {
  const Tag = href || onClick ? 'a' : 'span';
  return /*#__PURE__*/React.createElement(Tag, {
    href: href,
    onClick: onClick,
    style: {
      display: 'inline-flex',
      alignItems: 'baseline',
      gap: Math.round(size * 0.4),
      textDecoration: 'none',
      cursor: href || onClick ? 'pointer' : 'default',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: `var(--fw-bold) ${Math.round(size * 0.9)}px/1 var(--font-mono)`,
      color: 'var(--magenta-500)',
      letterSpacing: '-0.04em'
    }
  }, "</>"), /*#__PURE__*/React.createElement("span", {
    style: {
      font: `var(--fw-bold) ${size}px/1 var(--font-display)`,
      color: 'var(--text-strong)',
      letterSpacing: '-0.02em'
    }
  }, name, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--magenta-500)'
    }
  }, ".")));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Logo.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
function NavLink({
  label,
  active,
  onClick
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", {
    href: '#' + label.toLowerCase(),
    onClick: e => {
      e.preventDefault();
      onClick && onClick(label);
    },
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      position: 'relative',
      display: 'inline-flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
      font: 'var(--fw-medium) 14px/1 var(--font-body)',
      color: active || hover ? 'var(--text-strong)' : 'var(--text-default)',
      textDecoration: 'none',
      padding: '6px 0',
      transition: 'color var(--dur-fast) var(--ease-out)'
    }
  }, label, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 4,
      height: 4,
      borderRadius: '50%',
      background: 'var(--magenta-500)',
      opacity: active ? 1 : 0,
      transition: 'opacity var(--dur-fast)'
    }
  }));
}
function NavBar({
  links = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'],
  active = 'Home',
  onNavigate,
  ctaLabel = 'Hire Me',
  onCta,
  name,
  style
}) {
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr auto 1fr',
      alignItems: 'center',
      height: 'var(--nav-height)',
      gap: 24,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    name: name,
    onClick: () => onNavigate && onNavigate(links[0])
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 28,
      alignItems: 'center',
      paddingTop: 10
    }
  }, links.map(l => /*#__PURE__*/React.createElement(NavLink, {
    key: l,
    label: l,
    active: l === active,
    onClick: onNavigate
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end'
    }
  }, ctaLabel && /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "sm",
    iconRight: "arrow-up-right",
    onClick: onCta
  }, ctaLabel)));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  items = [],
  value,
  onChange,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: 'inline-flex',
      gap: 4,
      padding: 4,
      borderRadius: 'var(--radius-pill)',
      background: 'var(--surface-1)',
      border: '1px solid var(--border-subtle)',
      ...style
    }
  }, items.map(it => {
    const on = it === value;
    return /*#__PURE__*/React.createElement("button", {
      key: it,
      role: "tab",
      "aria-selected": on,
      onClick: () => onChange && onChange(it),
      style: {
        height: 32,
        padding: '0 16px',
        borderRadius: 'var(--radius-pill)',
        border: 0,
        cursor: 'pointer',
        font: 'var(--fw-medium) 13px/1 var(--font-body)',
        color: on ? 'var(--text-on-brand)' : 'var(--text-muted)',
        background: on ? 'var(--gradient-brand)' : 'transparent',
        transition: 'all var(--dur-base) var(--ease-out)'
      }
    }, it);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/About.jsx
try { (() => {
const {
  SectionHeading: SH_A,
  Card: Card_A,
  Icon: Icon_A
} = window.PortfolioDesignSystem_a1073b;
const ABOUT_STATS = [['3+', 'Years building for the web'], ['40+', 'Projects shipped'], ['98', 'Avg. Lighthouse score']];
function About() {
  return /*#__PURE__*/React.createElement("section", {
    id: "about",
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 64,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(SH_A, {
    eyebrow: "About me",
    title: "Design-minded engineer who sweats the details."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--type-lead)',
      color: 'var(--text-muted)',
      textWrap: 'pretty'
    }
  }, "I turn designs into fast, accessible interfaces. I care about clean component APIs, smooth interactions, and pages that load before you notice."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 12
    }
  }, ABOUT_STATS.map(([n, l]) => /*#__PURE__*/React.createElement(Card_A, {
    key: l,
    padding: 20
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-black) 32px/1 var(--font-display)',
      letterSpacing: '-0.03em',
      color: 'var(--text-strong)'
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      font: '400 13px/1.4 var(--font-body)',
      color: 'var(--text-subtle)'
    }
  }, l))))));
}
Object.assign(window, {
  About
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/About.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Contact.jsx
try { (() => {
const {
  SectionHeading: SH_C,
  Input: Input_C,
  Button: Btn_C,
  Card: Card_C,
  Icon: Icon_C,
  IconButton: IB_C,
  Badge: Badge_C,
  Logo: Logo_C
} = window.PortfolioDesignSystem_a1073b;
function Contact() {
  const [sent, setSent] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [err, setErr] = React.useState('');
  const submit = e => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setErr('Please enter a valid email');
      return;
    }
    setErr('');
    setSent(true);
  };
  return /*#__PURE__*/React.createElement("section", {
    id: "contact",
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1.2fr',
      gap: 64,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement(SH_C, {
    eyebrow: "Contact",
    title: "Let's build something together.",
    subtitle: "Have a project in mind or just want to say hi? My inbox is open."
  }), /*#__PURE__*/React.createElement(Badge_C, {
    tone: "success",
    style: {
      alignSelf: 'flex-start'
    }
  }, "Available for freelance"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      font: '400 15px/1 var(--font-body)',
      color: 'var(--text-default)',
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon_C, {
    name: "mail",
    size: 18,
    color: "var(--magenta-500)"
  }), "hello@devika.dev"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon_C, {
    name: "map-pin",
    size: 18,
    color: "var(--magenta-500)"
  }), "Remote \xB7 India"))), /*#__PURE__*/React.createElement(Card_C, {
    padding: 28
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: 300,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 14,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 52,
      height: 52,
      borderRadius: '50%',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--gradient-brand)',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement(Icon_C, {
    name: "check",
    size: 24
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-bold) 22px/1.2 var(--font-display)',
      color: 'var(--text-strong)'
    }
  }, "Message sent"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 15px/1.5 var(--font-body)',
      color: 'var(--text-muted)'
    }
  }, "Thanks! I'll get back to you within two days."), /*#__PURE__*/React.createElement(Btn_C, {
    variant: "ghost",
    onClick: () => {
      setSent(false);
      setEmail('');
    }
  }, "Send another")) : /*#__PURE__*/React.createElement("form", {
    onSubmit: submit,
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Input_C, {
    label: "Your name",
    placeholder: "Jane Doe"
  }), /*#__PURE__*/React.createElement(Input_C, {
    label: "Email",
    placeholder: "jane@company.com",
    value: email,
    onChange: e => setEmail(e.target.value),
    error: err
  }), /*#__PURE__*/React.createElement(Input_C, {
    label: "Message",
    multiline: true,
    rows: 5,
    placeholder: "Tell me about your project\u2026",
    style: {
      gridColumn: '1 / -1'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1'
    }
  }, /*#__PURE__*/React.createElement(Btn_C, {
    size: "lg",
    iconRight: "send",
    type: "submit"
  }, "Send Message")))));
}
function Footer({
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '28px 0',
      borderTop: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement(Logo_C, {
    size: 18,
    onClick: () => onNavigate('Home')
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '400 13px/1 var(--font-body)',
      color: 'var(--text-subtle)'
    }
  }, "\xA9 2026 Devika. Built with care."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(IB_C, {
    icon: "github",
    label: "GitHub",
    size: 36
  }), /*#__PURE__*/React.createElement(IB_C, {
    icon: "instagram",
    label: "Instagram",
    size: 36
  }), /*#__PURE__*/React.createElement(IB_C, {
    icon: "linkedin",
    label: "LinkedIn",
    size: 36
  })));
}
Object.assign(window, {
  Contact,
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Experience.jsx
try { (() => {
const {
  SectionHeading: SH_E,
  Tag: Tag_E
} = window.PortfolioDesignSystem_a1073b;
const JOBS = [{
  role: 'Frontend Developer',
  org: 'Freelance',
  time: '2024 — Now',
  text: 'Building marketing sites and web apps for startups and studios.',
  tags: ['Next.js', 'Tailwind']
}, {
  role: 'UI Engineer',
  org: 'Product agency',
  time: '2022 — 2024',
  text: 'Owned the shared component library across six client products.',
  tags: ['React', 'Storybook']
}, {
  role: 'Web Developer Intern',
  org: 'Digital studio',
  time: '2021 — 2022',
  text: 'Shipped responsive landing pages and email templates.',
  tags: ['HTML', 'SCSS']
}];
function Experience() {
  return /*#__PURE__*/React.createElement("section", {
    id: "experience",
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1.6fr',
      gap: 64
    }
  }, /*#__PURE__*/React.createElement(SH_E, {
    eyebrow: "Experience",
    title: "Where I've worked"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, JOBS.map((j, i) => /*#__PURE__*/React.createElement("div", {
    key: j.role,
    style: {
      display: 'grid',
      gridTemplateColumns: '130px 1fr',
      gap: 24,
      padding: '26px 0',
      borderTop: i ? '1px solid var(--border-subtle)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '500 13px/1.6 var(--font-mono)',
      color: 'var(--text-subtle)'
    }
  }, j.time), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-bold) 20px/1.2 var(--font-display)',
      letterSpacing: '-0.02em',
      color: 'var(--text-strong)'
    }
  }, j.role, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--magenta-500)'
    }
  }, "\xB7 ", j.org)), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: '400 15px/1.6 var(--font-body)',
      color: 'var(--text-muted)'
    }
  }, j.text), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginTop: 4
    }
  }, j.tags.map(t => /*#__PURE__*/React.createElement(Tag_E, {
    key: t,
    mono: true
  }, t))))))));
}
Object.assign(window, {
  Experience
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Experience.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Hero.jsx
try { (() => {
const DS = window.PortfolioDesignSystem_a1073b;
function Hero({
  onNavigate,
  active
}) {
  const {
    Frame,
    NavBar,
    Badge,
    Button,
    Eyebrow,
    IconButton
  } = DS;
  const fade = 'linear-gradient(to right, transparent 0, #000 16%, #000 84%, transparent 100%), linear-gradient(to bottom, transparent 0, #000 14%)';
  return /*#__PURE__*/React.createElement(Frame, {
    glowPosition: "64% 46%",
    padding: "0 44px",
    style: {
      height: 690
    }
  }, /*#__PURE__*/React.createElement(NavBar, {
    active: active,
    onNavigate: onNavigate,
    onCta: () => onNavigate('Contact')
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 618
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 56,
      width: 520,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    leading: "\uD83D\uDC4B",
    highlight: "Devika"
  }, "Hi, I'm"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: '30px 0 0',
      font: 'var(--fw-black) 70px/1.0 var(--font-display)',
      letterSpacing: '-0.035em',
      color: 'var(--lav-100)'
    }
  }, "Frontend", /*#__PURE__*/React.createElement("br", null), "Developer"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '42px 0 0',
      maxWidth: 470,
      font: 'var(--fw-regular) 17px/1.7 var(--font-body)',
      color: 'var(--text-muted)'
    }
  }, "I create responsive, user-friendly, and performance-driven websites with clean code and modern design."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      marginTop: 56
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    iconRight: "arrow-up-right",
    onClick: () => onNavigate('Projects'),
    style: {
      height: 54,
      padding: '0 30px'
    }
  }, "View My Work"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "outline",
    iconRight: "download",
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      height: 54,
      padding: '0 30px'
    }
  }, "Download CV"))), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/images/portrait-devika.png",
    alt: "Devika, frontend developer",
    style: {
      position: 'absolute',
      right: 162,
      bottom: 0,
      height: 600,
      WebkitMaskImage: fade,
      maskImage: fade,
      WebkitMaskComposite: 'source-in',
      maskComposite: 'intersect'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 26,
      bottom: 46,
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Let's connect"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "github",
    label: "GitHub",
    size: 42
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "instagram",
    label: "Instagram",
    size: 42
  })))));
}
Object.assign(window, {
  Hero
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Projects.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  SectionHeading: SH_P,
  Tabs: Tabs_P,
  ProjectCard: PC_P
} = window.PortfolioDesignSystem_a1073b;
const PROJECTS = [{
  title: 'ShopWave',
  cat: 'Web Apps',
  description: 'Headless storefront with sub-second page loads and a custom checkout.',
  tags: ['Next.js', 'Stripe'],
  year: '2026'
}, {
  title: 'Pulse Dashboard',
  cat: 'Web Apps',
  description: 'Realtime analytics dashboard with live charts and dark mode.',
  tags: ['React', 'D3'],
  year: '2025'
}, {
  title: 'Bloom Studio',
  cat: 'UI/UX',
  description: 'Brand site and component library for a floral design studio.',
  tags: ['Figma', 'Astro'],
  year: '2025'
}, {
  title: 'TrailMate',
  cat: 'Mobile',
  description: 'Offline-first hiking companion PWA with map caching.',
  tags: ['PWA', 'Leaflet'],
  year: '2024'
}, {
  title: 'Lumen Docs',
  cat: 'Web Apps',
  description: 'Documentation site with instant search and MDX components.',
  tags: ['Astro', 'Algolia'],
  year: '2024'
}, {
  title: 'Fitly',
  cat: 'Mobile',
  description: 'Workout tracker UI with gesture-driven set logging.',
  tags: ['React Native', 'Expo'],
  year: '2023'
}];
function Projects() {
  const [filter, setFilter] = React.useState('All');
  const shown = PROJECTS.filter(p => filter === 'All' || p.cat === filter);
  return /*#__PURE__*/React.createElement("section", {
    id: "projects",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: 24,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(SH_P, {
    eyebrow: "Selected work",
    title: "Projects",
    subtitle: "A few things I've designed and built recently."
  }), /*#__PURE__*/React.createElement(Tabs_P, {
    items: ['All', 'Web Apps', 'UI/UX', 'Mobile'],
    value: filter,
    onChange: setFilter
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
      gap: 20
    }
  }, shown.map(p => /*#__PURE__*/React.createElement(PC_P, _extends({
    key: p.title
  }, p)))));
}
Object.assign(window, {
  Projects
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Projects.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Skills.jsx
try { (() => {
const {
  SectionHeading: SH_S,
  Card: Card_S,
  Icon: Icon_S,
  Tag: Tag_S
} = window.PortfolioDesignSystem_a1073b;
const SKILL_GROUPS = [{
  icon: 'layout-grid',
  title: 'Frontend',
  items: ['React', 'Next.js', 'TypeScript', 'Tailwind']
}, {
  icon: 'palette',
  title: 'Design',
  items: ['Figma', 'Design systems', 'Motion']
}, {
  icon: 'smartphone',
  title: 'Responsive',
  items: ['Mobile-first', 'A11y', 'PWA']
}, {
  icon: 'zap',
  title: 'Performance',
  items: ['Core Web Vitals', 'Vite', 'Testing']
}];
function Skills() {
  return /*#__PURE__*/React.createElement("section", {
    id: "skills",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement(SH_S, {
    eyebrow: "Skills",
    title: "Tools I work with"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
      gap: 16
    }
  }, SKILL_GROUPS.map(g => /*#__PURE__*/React.createElement(Card_S, {
    key: g.title,
    interactive: true,
    padding: 24,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 42,
      height: 42,
      borderRadius: 10,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(192,77,239,.12)',
      border: '1px solid rgba(192,77,239,.3)',
      color: 'var(--magenta-500)'
    }
  }, /*#__PURE__*/React.createElement(Icon_S, {
    name: g.icon,
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-bold) 18px/1.2 var(--font-display)',
      color: 'var(--text-strong)'
    }
  }, g.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6
    }
  }, g.items.map(i => /*#__PURE__*/React.createElement(Tag_S, {
    key: i,
    mono: true
  }, i)))))));
}
Object.assign(window, {
  Skills
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Skills.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.ICONS = __ds_scope.ICONS;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Frame = __ds_scope.Frame;

__ds_ns.ProjectCard = __ds_scope.ProjectCard;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
