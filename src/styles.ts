import { css } from "lit";

// Only Home Assistant theme variables for backgrounds and text, so the card
// follows light, dark and "automatic" themes. Status colours are fixed.
export const styles = css`
  :host {
    --hc-tile: var(--secondary-background-color, #242424);
    --hc-text: var(--primary-text-color, #e1e1e1);
    --hc-grey: var(--secondary-text-color, #a8a8a8);
    --hc-line: var(--divider-color, #2c2c2c);
    --hc-accent: var(--primary-color, #4ea1ff);
    --hc-bg: var(--ha-card-background, var(--card-background-color, #1c1c1c));
    --hc-led: var(--hc-line);
    --hc-glow: transparent;
    --hc-warn: #ffd166;
    --hc-red: #ef5350;
    --hc-green: #66bb6a;
    --hc-lux: #ffe082;
    display: block;
  }

  /* ---- LED frame: the 3 px card border shows what the ring does ---- */
  ha-card {
    position: relative;
    padding: 3px;
    border: none;
    border-radius: var(--ha-card-border-radius, 15px);
    background: var(--hc-ring, var(--hc-led));
    box-shadow: 0 0 var(--hc-glow-size, 18px) var(--hc-glow);
    overflow: hidden;
    transition: box-shadow 0.4s;
  }
  ha-card.light-theme {
    --hc-glow-size: 10px;
  }
  .inner {
    background: var(--hc-bg);
    color: var(--hc-text);
    border-radius: calc(var(--ha-card-border-radius, 15px) - 3px);
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .clickable {
    cursor: pointer;
  }

  /* Rotating frames use a conic gradient with an animated angle. --hc-a is
     registered in horus-card.ts (@property doesn't work in shadow DOM). */
  @keyframes hc-spin {
    to {
      --hc-a: 360deg;
    }
  }
  @keyframes hc-pulse {
    50% {
      opacity: 0.55;
    }
  }
  @keyframes hc-blink {
    50% {
      --hc-ring: var(--hc-line);
      --hc-glow: transparent;
    }
  }
  .ring-pulse::before,
  .ring-blink {
    content: "";
  }
  /* pulsing: a layer under the inner card fades in and out */
  ha-card.ring-pulse::before {
    position: absolute;
    inset: 0;
    background: var(--hc-led);
    animation: hc-pulse var(--hc-speed, 1.6s) ease-in-out infinite;
  }
  ha-card.ring-pulse {
    background: var(--hc-line);
  }
  ha-card.ring-pulse .inner {
    position: relative;
  }
  ha-card.ring-blink {
    animation: hc-blink var(--hc-speed, 1s) steps(1) infinite;
  }
  ha-card.ring-spin {
    animation: hc-spin var(--hc-speed, 8s) linear infinite;
  }
  ha-card.ring-rainbow {
    --hc-ring: conic-gradient(from var(--hc-a, 0deg), #ff6b9d, #c792ea, #4ea1ff, #66bb6a, #ffd166, #ff6b9d);
    --hc-glow: rgba(199, 146, 234, 0.35);
  }
  ha-card.ring-scan {
    --hc-ring: conic-gradient(from var(--hc-a, 0deg), var(--hc-led) 0deg 40deg, var(--hc-line) 80deg 360deg);
  }
  ha-card.ring-wave {
    --hc-ring: conic-gradient(
      from var(--hc-a, 0deg),
      var(--hc-led),
      color-mix(in srgb, var(--hc-led) 35%, var(--hc-line)),
      var(--hc-led),
      color-mix(in srgb, var(--hc-led) 35%, var(--hc-line)),
      var(--hc-led)
    );
  }
  @media (prefers-reduced-motion: reduce) {
    ha-card,
    ha-card::before {
      animation: none !important;
    }
  }

  /* ---- header ---- */
  .head,
  .row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .grow {
    flex: 1;
    min-width: 0;
  }
  .eye {
    flex: none;
    width: 52px;
    height: 52px;
    display: grid;
    place-items: center;
    color: var(--hc-eye, var(--hc-accent));
  }
  .eye.small {
    width: 36px;
    height: 36px;
  }
  .title {
    font-size: 20px;
    font-weight: 500;
    line-height: 1.2;
  }
  .status {
    font-size: 14px;
    font-weight: 500;
    color: var(--hc-eye, var(--hc-accent));
  }
  .meta {
    font-size: 12px;
    color: var(--hc-grey);
    text-align: right;
  }
  .pill-mute {
    display: flex;
    gap: 6px;
    align-items: center;
    padding: 6px 10px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--hc-red) 20%, transparent);
    color: var(--hc-red);
    font-size: 12px;
    font-weight: 500;
    white-space: nowrap;
  }

  /* ---- tiles ---- */
  .grid4 {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
  }
  @container (max-width: 340px) {
    .grid4 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  .inner {
    container-type: inline-size;
  }
  .tile {
    background: var(--hc-tile);
    border-radius: 10px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .tile.row {
    flex-direction: row;
    padding: 12px;
  }
  .lbl {
    font-size: 12px;
    color: var(--hc-grey);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .val {
    font-size: 18px;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .warn {
    color: var(--hc-warn);
  }
  .good {
    color: var(--hc-green);
  }
  .bad {
    color: var(--hc-red);
  }
  .accent {
    color: var(--hc-accent);
  }
  .lux {
    color: var(--hc-lux);
  }
  ha-card.light-theme {
    --hc-lux: #e0a100;
  }
  ha-card.light-theme .warn {
    color: #c77800;
  }
  .text {
    font-size: 14px;
  }
  .icon {
    flex: none;
    display: block;
  }

  /* ---- media ---- */
  .media {
    gap: 12px;
    padding: 10px;
  }
  .cover {
    flex: none;
    width: 72px;
    height: 72px;
    border-radius: 8px;
    object-fit: cover;
    background: var(--hc-line);
    display: grid;
    place-items: center;
    color: var(--hc-grey);
  }
  .media-text {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .media-text > * {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .song {
    font-size: 15px;
    font-weight: 500;
  }
  .small {
    font-size: 11px;
    color: var(--hc-grey);
  }
  .progress {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    color: var(--hc-grey);
  }
  .bar {
    flex: 1;
    height: 4px;
    border-radius: 2px;
    background: var(--hc-line);
  }
  .bar > div {
    height: 4px;
    border-radius: 2px;
    background: var(--hc-text);
  }
  .ctl {
    flex: none;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: none;
    background: transparent;
    color: var(--hc-text);
    cursor: pointer;
    display: grid;
    place-items: center;
    padding: 0;
  }
  .ctl.play {
    width: 48px;
    height: 48px;
    background: var(--hc-text);
    color: var(--hc-bg);
  }
  .ctl:focus-visible,
  .btn:focus-visible,
  .tabs button:focus-visible {
    outline: 2px solid var(--hc-accent);
    outline-offset: 2px;
  }
  .volume {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding-left: 8px;
    color: var(--hc-grey);
    font-size: 12px;
  }
  input[type="range"] {
    flex: 1;
    min-width: 0;
    accent-color: var(--hc-accent);
    height: 24px;
  }
  .ledline {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: var(--hc-grey);
  }
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--hc-eye, var(--hc-led));
    flex: none;
  }

  /* ---- tabs and buttons ---- */
  .tabs {
    display: flex;
    border-bottom: 1px solid var(--hc-line);
  }
  .tabs button {
    font: inherit;
    font-size: 14px;
    font-weight: 500;
    color: var(--hc-grey);
    background: none;
    border: 0;
    border-bottom: 2px solid transparent;
    padding: 12px 16px;
    cursor: pointer;
    min-height: 44px;
  }
  .tabs button.on {
    color: var(--hc-accent);
    border-bottom-color: var(--hc-accent);
  }
  .btn {
    font: inherit;
    font-size: 14px;
    font-weight: 500;
    background: var(--hc-tile);
    color: var(--hc-text);
    border: 1px solid var(--hc-line);
    border-radius: 8px;
    padding: 0 14px;
    min-height: 40px;
    cursor: pointer;
    white-space: nowrap;
  }
  .btn.on {
    background: color-mix(in srgb, var(--hc-accent) 25%, var(--hc-tile));
    border-color: transparent;
  }
  .btn.red {
    color: var(--hc-red);
  }
  .btn:disabled {
    opacity: 0.4;
    cursor: default;
  }
  .hint {
    font-size: 12px;
    color: var(--hc-grey);
    margin-left: auto;
    text-align: right;
  }
  .wrap {
    flex-wrap: wrap;
  }

  /* ---- charts ---- */
  .chart-head {
    display: flex;
    align-items: baseline;
    gap: 12px;
    font-size: 14px;
    font-weight: 500;
  }
  .legend {
    margin-left: auto;
    display: flex;
    gap: 12px;
    font-size: 12px;
    font-weight: 400;
    color: var(--hc-grey);
  }
  .legend span::before {
    content: "";
    display: inline-block;
    width: 10px;
    height: 3px;
    border-radius: 2px;
    margin-right: 5px;
    vertical-align: middle;
    background: var(--c);
  }
  svg.chart {
    width: 100%;
    height: 80px;
    display: block;
    overflow: visible;
  }
  svg.chart path,
  svg.chart line,
  svg.chart rect,
  svg.chart circle {
    vector-effect: non-scaling-stroke;
  }
  .axis {
    display: flex;
    justify-content: space-between;
    font-size: 10px;
    color: var(--hc-grey);
    position: relative;
    height: 14px;
  }
  .axis span {
    position: absolute;
    transform: translateX(-50%);
    white-space: nowrap;
  }
  .axis span:first-child {
    transform: none;
  }
  .axis span:last-child {
    transform: translateX(-100%);
  }
  .chart-box {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .empty {
    font-size: 12px;
    color: var(--hc-grey);
    padding: 24px 0;
    text-align: center;
  }

  /* ---- radar ---- */
  svg.radar {
    width: 100%;
    display: block;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    background: var(--hc-tile);
    border-radius: 10px;
  }
  .fan {
    fill: color-mix(in srgb, var(--hc-accent) 10%, transparent);
    stroke: color-mix(in srgb, var(--hc-accent) 30%, transparent);
  }
  .grid {
    fill: none;
    stroke: color-mix(in srgb, var(--hc-accent) 22%, transparent);
    stroke-dasharray: 4 5;
  }
  .zone {
    stroke-width: 1.5;
  }
  .zone.sel {
    stroke-width: 2.5;
  }
  .zone-label {
    font-size: 12px;
    font-weight: 500;
    pointer-events: none;
  }
  .zone-label.sub {
    font-weight: 400;
    opacity: 0.85;
  }
  .handle {
    fill: #fff;
    stroke: #111;
    stroke-width: 1;
  }
  .target {
    fill: var(--hc-accent);
    pointer-events: none;
  }
  .target-halo {
    fill: color-mix(in srgb, var(--hc-accent) 25%, transparent);
    pointer-events: none;
  }
  .radar-dev {
    fill: var(--hc-accent);
  }
  .radar-text {
    font-size: 11px;
    fill: var(--hc-grey);
  }
  .field {
    font: inherit;
    font-size: 15px;
    width: 100%;
    box-sizing: border-box;
    background: var(--hc-tile);
    color: var(--hc-text);
    border: 1px solid var(--hc-line);
    border-radius: 8px;
    padding: 10px;
    min-height: 44px;
  }
  .field:focus {
    outline: 2px solid var(--hc-accent);
    border-color: transparent;
  }
  .section-title {
    font-size: 14px;
    font-weight: 500;
  }
  .fields {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
  }
  .fields label {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 12px;
    color: var(--hc-grey);
  }
  .grid3 {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .mono {
    font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  }
  textarea.yaml {
    font-size: 12px;
    line-height: 1.45;
    resize: vertical;
    white-space: pre;
    overflow: auto;
  }
  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
  }

  /* ---- toggles ---- */
  .toggle {
    font: inherit;
    font-size: 14px;
    display: flex;
    align-items: center;
    gap: 10px;
    background: none;
    border: 0;
    color: var(--hc-text);
    padding: 6px 4px;
    min-height: 44px;
    cursor: pointer;
    text-align: left;
  }
  .toggle:disabled {
    opacity: 0.4;
    cursor: default;
  }
  .toggle:focus-visible {
    outline: 2px solid var(--hc-accent);
    outline-offset: 2px;
    border-radius: 8px;
  }
  .knob {
    flex: none;
    width: 36px;
    height: 20px;
    border-radius: 10px;
    background: var(--hc-line);
    position: relative;
    transition: background 0.2s;
  }
  .knob::after {
    content: "";
    position: absolute;
    top: 2px;
    left: 2px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #fff;
    transition: transform 0.2s;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
  }
  .knob.on {
    background: var(--hc-accent);
  }
  .knob.on::after {
    transform: translateX(16px);
  }
  .toggle-text {
    display: flex;
    flex-direction: column;
  }
  .toggles {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 12px;
  }
  @container (max-width: 420px) {
    .toggles {
      grid-template-columns: 1fr;
    }
  }

  /* ---- air quality ---- */
  .air-pill,
  .air-line {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 500;
  }
  .air-pill {
    padding: 6px 12px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--c) 18%, transparent);
    color: var(--c);
  }
  .air-line {
    font-size: 11px;
    color: var(--c);
    white-space: nowrap;
    overflow: hidden;
  }
  .air-good {
    --c: var(--hc-green);
  }
  .air-medium {
    --c: var(--hc-warn);
  }
  .air-bad {
    --c: var(--hc-red);
  }
  ha-card.light-theme .air-good {
    --c: #2e7d32;
  }

  /* ---- chips (effects, ranges) ---- */
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    align-items: center;
  }
  .chip {
    font: inherit;
    font-size: 13px;
    min-height: 36px;
    padding: 0 12px;
    border-radius: 18px;
    border: 1px solid var(--hc-line);
    background: var(--hc-tile);
    color: var(--hc-text);
    cursor: pointer;
  }
  .chip.on {
    background: color-mix(in srgb, var(--hc-accent) 25%, var(--hc-tile));
    border-color: var(--hc-accent);
  }
  .chip:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
  .chip:focus-visible {
    outline: 2px solid var(--hc-accent);
    outline-offset: 2px;
  }

  /* ---- LED tab ---- */
  .led-top {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  svg.preview {
    width: 120px;
    height: 120px;
    flex: none;
  }
  @keyframes pv-spin {
    to {
      transform: rotate(360deg);
    }
  }
  @keyframes pv-pulse {
    50% {
      opacity: 0.35;
    }
  }
  @keyframes pv-blink {
    50% {
      opacity: 0;
    }
  }
  @keyframes pv-fade {
    to {
      filter: hue-rotate(360deg);
    }
  }
  .pv-spin,
  .pv-pulse,
  .pv-blink,
  .pv-fade {
    transform-origin: 60px 60px;
  }
  .pv-spin {
    animation: pv-spin var(--hc-speed, 3s) linear infinite;
  }
  .pv-pulse {
    animation: pv-pulse var(--hc-speed, 2s) ease-in-out infinite;
  }
  .pv-blink {
    animation: pv-blink var(--hc-speed, 1s) steps(1) infinite;
  }
  .pv-fade {
    animation: pv-fade 12s linear infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    .pv-spin,
    .pv-pulse,
    .pv-blink,
    .pv-fade {
      animation: none;
    }
  }
  .wheels {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }
  @container (max-width: 420px) {
    .wheels {
      grid-template-columns: 1fr;
    }
  }
  .wheel-box {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .wheel-wrap {
    position: relative;
    width: min(100%, 200px);
    aspect-ratio: 1;
    margin: 4px auto;
    touch-action: none;
    cursor: crosshair;
  }
  .wheel-wrap.disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }
  .wheel {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: radial-gradient(circle, #fff 0%, rgba(255, 255, 255, 0) 70%), conic-gradient(var(--stops));
  }
  .wheel.ring {
    background: conic-gradient(var(--stops));
    -webkit-mask: radial-gradient(circle, transparent 66%, #000 67%);
    mask: radial-gradient(circle, transparent 66%, #000 67%);
  }
  .wheel-handle {
    position: absolute;
    width: 26px;
    height: 26px;
    margin: -13px 0 0 -13px;
    border-radius: 50%;
    border: 3px solid #fff;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.5), 0 2px 6px rgba(0, 0, 0, 0.4);
    pointer-events: none;
  }
  .slider {
    display: flex;
    flex-direction: column;
    gap: 2px;
    font-size: 14px;
  }
  .slider.disabled {
    opacity: 0.5;
  }
  .slider input[type="range"] {
    width: 100%;
    height: 32px;
  }

  /* ---- heatmap ---- */
  .heat-legend {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-left: auto;
  }
  .heat-bar {
    width: 64px;
    height: 8px;
    border-radius: 4px;
    background: linear-gradient(90deg, rgba(255, 90, 54, 0.15), rgba(255, 90, 54, 0.85));
  }
  .custom-range label {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
`;
