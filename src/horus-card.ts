/*
 * HORUS Card – Home Assistant dashboard card for the HORUS voice satellite.
 * https://github.com/Lemaro2211/Project-HORUS
 *
 * Views:  main    – LED frame, values, presence, media
 *         sensors – all sensor values and three 24 h charts
 *         radar   – LD2450 top view with drag & drop zones
 */

import { LitElement, html, svg, nothing, type PropertyValues, type TemplateResult } from "lit";
import { styles } from "./styles";
import { language, relativeTime, shortAge, t, type TextKey } from "./localize";
import {
  areaPath,
  autoScale,
  dayMarks,
  linePath,
  loadHistory,
  onRanges,
  yFor,
  type History,
  type Scale,
} from "./charts";
import type { HassEntity, HomeAssistant, HorusCardConfig, LedState } from "./types";
import { buildYaml, codeFromEvent, codeFromSummary, isComplete, sendCall, type IrCode } from "./ir";

const VERSION = "0.2.0";

// ---- radar geometry (SVG units). LD2450: ±60°, 6 m. ----
const RADAR_W = 520;
const RADAR_H = 330;
const OX = RADAR_W / 2; // radar position
const OY = 318;
const RANGE_MM = 6000;
const R_PX = 300;
const PX = R_PX / RANGE_MM; // px per mm
// Zone limits of the ESPHome ld2450 component
const ZONE_X_MM = 4860;
const ZONE_Y_MM = 7560;
const ZONE_COLORS = ["#66bb6a", "#ff9f43", "#c792ea"];

// ---- chart geometry ----
const CW = 520;
const CH = 70;

// ---- icons (Material Design Icons paths, Apache 2.0) ----
const ICON = {
  micOff:
    "M19,11C19,12.19 18.66,13.3 18.1,14.28L16.87,13.05C17.14,12.43 17.3,11.74 17.3,11H19M15,11.16L9,5.18V5A3,3 0 0,1 12,2A3,3 0 0,1 15,5V11L15,11.16M4.27,3L21,19.73L19.73,21L15.54,16.81C14.77,17.27 13.91,17.58 13,17.72V21H11V17.72C7.72,17.23 5,14.41 5,11H6.7C6.7,14 9.24,16.1 12,16.1C12.81,16.1 13.6,15.91 14.31,15.58L12.65,13.92L12,14A3,3 0 0,1 9,11V10.28L3,4.27L4.27,3Z",
  account:
    "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z",
  music: "M21,3V15.5A3.5,3.5 0 0,1 17.5,19A3.5,3.5 0 0,1 14,15.5A3.5,3.5 0 0,1 17.5,12C18.04,12 18.55,12.12 19,12.34V6.47L9,8.6V17.5A3.5,3.5 0 0,1 5.5,21A3.5,3.5 0 0,1 2,17.5A3.5,3.5 0 0,1 5.5,14C6.04,14 6.55,14.12 7,14.34V6L21,3Z",
  prev: "M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z",
  next: "M16,18H18V6H16M6,18L14.5,12L6,6V18Z",
  play: "M8,5.14V19.14L19,12.14L8,5.14Z",
  pause: "M14,19H18V5H14M6,19H10V5H6V19Z",
  volume:
    "M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z",
  back: "M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",
};

function icon(path: string, size = 20, cls = "icon"): TemplateResult {
  return html`<svg class=${cls} width=${size} height=${size} viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d=${path}></path>
  </svg>`;
}

/** The official HORUS logo (images/horus-logo.svg) in the current text colour, without its background */
function logo(size: number): TemplateResult {
  const bars = [
    [31.0, 76.5, 78.5], [34.8, 75.8, 79.2], [38.6, 76.2, 78.8], [42.4, 74.8, 80.2], [46.2, 75.8, 79.2], [50.0, 74.0, 81.0],
    [53.8, 75.5, 79.5], [57.6, 74.8, 80.2], [61.4, 76.2, 78.8], [65.2, 75.8, 79.2], [69.0, 76.5, 78.5],
  ];
  return html`<svg width=${size} height=${size} viewBox="0 0 100 100" fill="none" stroke="currentColor"
    stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
    <polygon points="97,50 73.5,90.7 26.5,90.7 3,50 26.5,9.3 73.5,9.3" stroke-width="2.4"></polygon>
    <polygon points="91,50 70.5,85.51 29.5,85.51 9,50 29.5,14.49 70.5,14.49" stroke-width="1.3"></polygon>
    <g transform="translate(50 43) scale(.66) translate(-50 -50)">
      <path d="M8 54 Q50 14 92 54 Q50 84 8 54Z" stroke-width="3.2"></path>
      <path d="M16 36 Q50 6 84 36" stroke-width="4.2"></path>
      <circle cx="50" cy="52" r="13" stroke-width="3"></circle>
      <path d="M50 52 L52.26 39.2 A13 13 0 0 1 62.8 49.74Z" fill="currentColor" stroke="none"></path>
      <circle cx="50" cy="52" r="3" fill="currentColor" stroke="none"></circle>
      <path d="M42 70 V90" stroke-width="3.2"></path>
      <path d="M62 70 Q74 94 90 82 Q96 76 90 70" stroke-width="3.2"></path>
    </g>
    ${bars.map(([x, y1, y2]) => svg`<path d="M${x} ${y1}V${y2}" stroke-width="2"></path>`)}
  </svg>`;
}

// ---- LED frame ----
interface LedLook {
  state: LedState | "night";
  label: string;
  color: string; // eye / status colour
  cls: string; // frame animation classes
  speed?: string;
  glow: boolean;
}

const LED_DEFAULT_COLOR: Partial<Record<LedState, string>> = {
  muted: "#ef5350",
  timer: "#ff7300",
  no_connection: "#ff9f43",
  listening: "#4ea1ff",
  thinking: "#4ea1ff",
  replying: "#66bb6a",
  error: "#ef5350",
  notification: "#4ea1ff",
  lamp: "#ffa64d",
  volume: "#4ea1ff",
};

// light.<device>_led_ring effect -> state, for firmware without the LED state sensor
const EFFECT_STATE: Record<string, LedState> = {
  Listening: "listening",
  Thinking: "thinking",
  Replying: "replying",
  Error: "error",
  Timer: "timer",
  "No connection": "no_connection",
  Notification: "notification",
  Volume: "volume",
  "Color picker": "color_picking",
};

const KNOCKS: Record<string, string> = { single: "1", double: "2", triple: "3", quadruple: "4", multi: "5+" };

interface Zone {
  n: number;
  active: boolean;
  name: string;
  color: string;
  // mm, normalised: x1 < x2, y1 < y2 (radar coordinates)
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  people: number | null;
}

interface Drag {
  n: number;
  mode: string; // move | nw | ne | sw | se
  startX: number;
  startY: number;
  orig: Zone;
}

type Tab = "sensors" | "radar" | "ir";

export class HorusCard extends LitElement {
  static override styles = styles;

  static override properties = {
    hass: { attribute: false },
    _config: { state: true },
    _tab: { state: true },
    _expanded: { state: true },
    _editing: { state: true },
    _draft: { state: true },
    _sel: { state: true },
    _history: { state: true },
    _historyError: { state: true },
    _tick: { state: true },
    _irEvent: { state: true },
    _irName: { state: true },
    _irYaml: { state: true },
    _irNote: { state: true },
  };

  hass?: HomeAssistant;
  private _config!: HorusCardConfig;
  private _tab: Tab = "sensors";
  private _expanded = false;
  private _editing = false;
  private _draft: Zone | null = null;
  private _drag: Drag | null = null;
  private _sel = 1;
  private _pending: Record<number, { zone: Zone; until: number }> = {};
  private _history: History | null = null;
  private _historyError = false;
  private _historyLoading = false;
  private _tick = 0;
  private _timer?: number;
  // IR learning
  private _irEvent: IrCode | null = null;
  private _irName = "";
  private _irYaml = "";
  private _irNote = "";
  private _irUnsub?: Promise<() => void>;
  private _irSubscribed = false;
  private _irEventsFailed = false;

  // ------------------------------------------------------------------ setup
  setConfig(config: HorusCardConfig): void {
    if (!config) throw new Error("Invalid configuration");
    this._config = { device: "horus", view: "main", show_media: true, co2_warning: 1000, zones: [], ...config };
    if (this._config.view === "radar") this._tab = "radar";
    if (this._config.view === "sensors") this._tab = "sensors";
    if (this._config.view === "ir") this._tab = "ir";
  }

  static getStubConfig(): Partial<HorusCardConfig> {
    return { device: "horus", title: "HORUS", view: "main" };
  }

  getCardSize(): number {
    return this._view() === "main" ? 7 : 12;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  override connectedCallback(): void {
    super.connectedCallback();
    // 1 s tick for the media progress and "x min ago" texts
    this._timer = window.setInterval(() => (this._tick = (this._tick + 1) % 1e6), 1000);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this._timer);
    this._irUnsub?.then((unsub) => unsub()).catch(() => undefined);
    this._irUnsub = undefined;
    this._irSubscribed = false;
  }

  protected override shouldUpdate(changed: PropertyValues): boolean {
    if (!this._config) return false;
    if (changed.has("_tick") && changed.size === 1) {
      // Only redraw every second when something visibly changes with time
      return this._mediaPlaying() || this._view() !== "main" || this._tick % 30 === 0;
    }
    return true;
  }

  protected override updated(): void {
    if (this._view() === "sensors") this._maybeLoadHistory();
    if (this._view() === "ir") this._subscribeIr();
  }

  // --------------------------------------------------------------- helpers
  private get _lang(): string {
    return language(this.hass?.locale?.language || this.hass?.language);
  }

  private _t(key: TextKey, vars?: Record<string, string | number>): string {
    return t(this._lang, key, vars);
  }

  private _id(domain: string, name: string): string {
    return `${domain}.${this._config.device}_${name}`;
  }

  private _st(id: string): HassEntity | undefined {
    return this.hass?.states[id];
  }

  private _val(id: string): number | null {
    const s = this._st(id);
    if (!s) return null;
    const v = parseFloat(s.state);
    return isNaN(v) ? null : v;
  }

  private _fmt(v: number | null, digits = 0, unit = ""): string {
    if (v === null) return "–";
    const n = v.toLocaleString(this._lang, {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
      useGrouping: false,
    });
    return unit ? `${n} ${unit}` : n;
  }

  private _view(): "main" | Tab {
    if (this._config.view === "main" && !this._expanded) return "main";
    return this._tab;
  }

  // ------------------------------------------------------------------ LED
  private _ledState(): LedState {
    const sensor = this._st(this._id("sensor", "led_state"));
    if (sensor && sensor.state !== "unavailable" && sensor.state !== "unknown" && sensor.state !== "") {
      return sensor.state as LedState;
    }
    // Fallback: firmware without the LED state sensor
    const light = this._st(this._id("light", "led_ring"));
    if (!light || light.state === "unavailable") return sensor ? "offline" : "off";
    if (this._st(this._id("binary_sensor", "microphone_muted"))?.state === "on") return "muted";
    if (light.state !== "on") return "off";
    const effect = light.attributes.effect as string | undefined;
    if (effect && EFFECT_STATE[effect]) return EFFECT_STATE[effect];
    if (!effect || effect === "None") return "lamp";
    return "idle";
  }

  private _led(): LedLook {
    const state = this._ledState();
    const colorSensor = this._st(this._id("sensor", "led_color"))?.state || "";
    const fwColor = /^#[0-9a-f]{6}$/i.test(colorSensor) ? colorSensor : "";
    // The firmware colours are raw LED values (very saturated). Fixed states use
    // the card palette, states with a user-chosen colour use the firmware one.
    const userColor = ["notification", "lamp", "volume"].includes(state);
    const color = (userColor && fwColor) || LED_DEFAULT_COLOR[state] || "#c792ea";
    const label = this._t(`led.${state}` as TextKey);
    switch (state) {
      case "muted":
        return { state, label, color, cls: "", glow: true };
      case "timer":
        return { state, label, color, cls: "ring-blink", speed: "0.8s", glow: true };
      case "no_connection":
        return { state, label, color, cls: "ring-pulse", speed: "2.4s", glow: false };
      case "listening":
        return { state, label, color, cls: "ring-pulse", speed: "1.6s", glow: true };
      case "thinking":
        return { state, label, color, cls: "ring-scan ring-spin", speed: "1.2s", glow: true };
      case "replying":
        return { state, label, color, cls: "ring-wave ring-spin", speed: "3s", glow: true };
      case "error":
        return { state, label, color, cls: "ring-blink", speed: "0.6s", glow: true };
      case "notification":
        return { state, label, color, cls: "ring-pulse", speed: "2s", glow: true };
      case "lamp":
      case "volume":
        return { state, label, color, cls: "", glow: true };
      case "color_picking":
        return { state, label, color: "#c792ea", cls: "ring-rainbow ring-spin", speed: "4s", glow: true };
      case "idle": {
        const effect = this._st(this._id("select", "led_effect"))?.state || "";
        const lbl = effect ? `${label} · ${effect}` : label;
        if (effect === "Solid" && fwColor) return { state, label: lbl, color: fwColor, cls: "", glow: true };
        if (effect === "Breathing")
          return { state, label: lbl, color: "#ffb74d", cls: "ring-pulse", speed: "5s", glow: true };
        const speed = effect === "Rotating gradient" ? "15s" : effect === "Color fade" ? "30s" : "8s";
        return { state, label: lbl, color: "#c792ea", cls: "ring-rainbow ring-spin", speed, glow: true };
      }
      case "offline":
        return { state, label, color: "#9e9e9e", cls: "", glow: false };
      default: {
        // off
        const night = this._st(this._id("switch", "night_mode"))?.state === "on";
        return {
          state: night ? "night" : "off",
          label: night ? this._t("led.night") : label,
          color: "#9e9e9e",
          cls: "",
          glow: false,
        };
      }
    }
  }

  private _frameStyle(led: LedLook): string {
    const dark = this.hass?.themes?.darkMode !== false;
    const colored = !["off", "night", "offline", "color_picking"].includes(led.state) && !led.cls.includes("rainbow");
    const parts = [`--hc-eye:${led.color}`];
    if (colored) parts.push(`--hc-led:${led.color}`);
    if (led.speed) parts.push(`--hc-speed:${led.speed}`);
    if (led.glow && colored) parts.push(`--hc-glow:${led.color}${dark ? "66" : "40"}`);
    return parts.join(";");
  }

  // ----------------------------------------------------------------- render
  protected override render() {
    if (!this.hass || !this._config) return nothing;
    const led = this._led();
    const view = this._view();
    const dark = this.hass.themes?.darkMode !== false;
    return html`
      <ha-card class="${led.cls} ${dark ? "dark-theme" : "light-theme"}" style=${this._frameStyle(led)}>
        <div class="inner">
          ${view === "main" ? this._renderMain(led) : this._renderDetail(led, view)}
        </div>
      </ha-card>
    `;
  }

  private _header(led: LedLook, big: boolean, right: TemplateResult | typeof nothing = nothing) {
    const muted = this._st(this._id("binary_sensor", "microphone_muted"))?.state === "on";
    return html`
      <div class="head">
        <div class="eye ${big ? "" : "small"}">${logo(big ? 52 : 36)}</div>
        <div class="grow">
          <div class="title">${this._config.title || "HORUS"}</div>
          ${big ? html`<div class="status">${led.label}</div>` : nothing}
        </div>
        ${muted ? html`<div class="pill-mute">${icon(ICON.micOff, 14)}${this._t("hardware_mute")}</div>` : nothing}
        ${right}
      </div>
    `;
  }

  private _tile(label: string, value: string, cls = "") {
    return html`<div class="tile"><div class="lbl">${label}</div><div class="val ${cls}">${value}</div></div>`;
  }

  // ---- main card ----
  private _openDetail = (ev: Event) => {
    if ((ev as KeyboardEvent).key && !["Enter", " "].includes((ev as KeyboardEvent).key)) return;
    ev.preventDefault();
    const path = this._config.navigation_path;
    if (path) {
      history.pushState(null, "", path);
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    } else {
      this._expanded = true;
    }
  };

  private _renderMain(led: LedLook) {
    const co2 = this._val(this._id("sensor", "co2"));
    const lux = this._val(this._id("sensor", "illuminance"));
    const count = this._val(this._id("sensor", "presence_target_count"));
    const zones = this._zones().filter((z) => z.active && (z.people ?? 0) > 0).map((z) => z.name);
    const people =
      count === null
        ? "–"
        : count === 0
          ? this._t("nobody")
          : count === 1
            ? this._t("people_one")
            : this._t("people_other", { n: count });
    return html`
      <div class="clickable" role="button" tabindex="0" @click=${this._openDetail} @keydown=${this._openDetail}
        style="display:flex;flex-direction:column;gap:14px">
        ${this._header(led, true)}
        <div class="grid4">
          ${this._tile(this._t("temp_short"), this._fmt(this._val(this._id("sensor", "temperature")), 1, "°C"))}
          ${this._tile(this._t("humidity"), this._fmt(this._val(this._id("sensor", "humidity")), 0, "%"))}
          ${this._tile(this._t("co2"), this._fmt(co2), co2 !== null && co2 >= this._config.co2_warning! ? "warn" : "")}
          ${this._tile(this._t("light"), this._fmt(lux, 0, "lx"), lux !== null && lux > 0 ? "lux" : "")}
        </div>
        <div class="tile row">
          <span class="good">${icon(ICON.account, 20)}</span>
          <span class="grow text">${people}${zones.length ? ` · ${zones.join(", ")}` : ""}</span>
          <span class="lbl">VOC ${this._fmt(this._val(this._id("sensor", "voc_index")))} · NOx
            ${this._fmt(this._val(this._id("sensor", "nox_index")))}</span>
        </div>
      </div>
      ${this._renderMedia()}
      <div class="ledline"><span class="dot"></span>${this._t("led.ring")}: ${led.label}</div>
    `;
  }

  // ---- media ----
  private _mediaEntity(): HassEntity | undefined {
    if (this._config.show_media === false) return undefined;
    return this._st(this._config.media_player || `media_player.${this._config.device}`);
  }

  private _mediaPlaying(): boolean {
    return this._mediaEntity()?.state === "playing";
  }

  private _media(service: string, data: Record<string, unknown> = {}) {
    const mp = this._mediaEntity();
    if (mp) this.hass!.callService("media_player", service, { entity_id: mp.entity_id, ...data });
  }

  private _renderMedia() {
    const mp = this._mediaEntity();
    if (!mp || mp.state === "unavailable") return nothing;
    const a = mp.attributes;
    const playing = mp.state === "playing";
    const duration = Number(a.media_duration) || 0;
    let pos = Number(a.media_position) || 0;
    if (playing && a.media_position_updated_at) {
      pos += (Date.now() - Date.parse(a.media_position_updated_at)) / 1000;
    }
    pos = Math.min(pos, duration || pos);
    const pct = duration ? (pos / duration) * 100 : 0;
    const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
    const vol = Math.round((Number(a.volume_level) || 0) * 100);
    const source = [a.app_name || a.friendly_name, a.source].filter(Boolean).join(" · ");
    const sub = [a.media_artist, a.media_album_name].filter(Boolean).join(" · ");
    return html`
      <div class="tile row media">
        ${a.entity_picture
          ? html`<img class="cover" src=${a.entity_picture} alt="" />`
          : html`<div class="cover">${icon(ICON.music, 28)}</div>`}
        <div class="grow media-text">
          <div class="small">${source}</div>
          <div class="song">${a.media_title || this._t("nothing_playing")}</div>
          <div class="lbl">${sub}</div>
          ${duration
            ? html`<div class="progress">
                <span>${mmss(pos)}</span>
                <div class="bar"><div style="width:${pct}%"></div></div>
                <span>${mmss(duration)}</span>
              </div>`
            : nothing}
        </div>
      </div>
      <div class="row">
        <button class="ctl" aria-label=${this._t("previous")} @click=${() => this._media("media_previous_track")}>
          ${icon(ICON.prev, 22)}
        </button>
        <button class="ctl play" aria-label=${playing ? this._t("pause") : this._t("play")}
          @click=${() => this._media("media_play_pause")}>
          ${icon(playing ? ICON.pause : ICON.play, 22)}
        </button>
        <button class="ctl" aria-label=${this._t("next")} @click=${() => this._media("media_next_track")}>
          ${icon(ICON.next, 22)}
        </button>
        <div class="volume">
          ${icon(ICON.volume, 18)}
          <input type="range" min="0" max="100" .value=${String(vol)} aria-label=${this._t("volume")}
            @input=${(e: Event) => {
              const out = (e.target as HTMLElement).nextElementSibling;
              if (out) out.textContent = `${(e.target as HTMLInputElement).value} %`;
            }}
            @change=${(e: Event) =>
              this._media("volume_set", { volume_level: Number((e.target as HTMLInputElement).value) / 100 })} />
          <span>${vol} %</span>
        </div>
      </div>
    `;
  }

  // ---- detail card ----
  private _renderDetail(led: LedLook, tab: Tab) {
    let right: TemplateResult;
    if (tab === "radar") {
      const n = this._targets().length;
      right = html`<div class="meta">${this._t("targets", { n })}</div>`;
    } else {
      right = html`<div class="meta">${this._onlineText()}</div>`;
    }
    const back =
      this._config.view === "main"
        ? html`<button class="ctl" aria-label=${this._t("back")} @click=${() => {
            this._expanded = false;
            this._editing = false;
          }}>${icon(ICON.back, 22)}</button>`
        : nothing;
    return html`
      <div class="row">${back}<div class="grow">${this._header(led, false, right)}</div></div>
      <div class="tabs" role="tablist">
        <button role="tab" aria-selected=${tab === "sensors"} class=${tab === "sensors" ? "on" : ""}
          @click=${() => (this._tab = "sensors")}>${this._t("tab_sensors")}</button>
        <button role="tab" aria-selected=${tab === "radar"} class=${tab === "radar" ? "on" : ""}
          @click=${() => (this._tab = "radar")}>${this._t("tab_radar")}</button>
        ${this._config.show_ir !== false
          ? html`<button role="tab" aria-selected=${tab === "ir"} class=${tab === "ir" ? "on" : ""}
              @click=${() => (this._tab = "ir")}>${this._t("tab_ir")}</button>`
          : nothing}
      </div>
      ${tab === "sensors" ? this._renderSensors() : tab === "radar" ? this._renderRadar() : this._renderIr()}
    `;
  }

  private _onlineText(): string {
    const ids = ["temperature", "humidity", "co2", "illuminance", "led_state"].map((n) => this._id("sensor", n));
    const states = ids.map((id) => this._st(id)).filter((s): s is HassEntity => !!s);
    if (!states.length || states.every((s) => s.state === "unavailable")) return this._t("led.offline");
    const last = Math.max(...states.map((s) => Date.parse(s.last_updated)));
    return this._t("updated", { t: relativeTime(this._lang, last) });
  }

  // ---- sensors tab ----
  private _knockText(): string {
    const ev = this._st(this._id("event", "knock"));
    if (!ev || !ev.state || ev.state === "unknown" || ev.state === "unavailable") return "–";
    const n = KNOCKS[ev.attributes.event_type] || "?";
    return `${n}× · ${shortAge(this._lang, Date.parse(ev.state))}`;
  }

  private _renderSensors() {
    const co2 = this._val(this._id("sensor", "co2"));
    const voc = this._val(this._id("sensor", "voc_index"));
    const nox = this._val(this._id("sensor", "nox_index"));
    const lux = this._val(this._id("sensor", "illuminance"));
    const vocCls = voc === null ? "" : voc > 250 ? "bad" : voc > 150 ? "warn" : "good";
    const noxCls = nox === null ? "" : nox > 150 ? "bad" : nox > 20 ? "warn" : "good";
    return html`
      <div class="grid4">
        ${this._tile(this._t("temperature"), this._fmt(this._val(this._id("sensor", "temperature")), 1, "°C"))}
        ${this._tile(this._t("humidity"), this._fmt(this._val(this._id("sensor", "humidity")), 0, "%"))}
        ${this._tile(this._t("pressure"), this._fmt(this._val(this._id("sensor", "pressure")), 0, "hPa"))}
        ${this._tile(this._t("light"), this._fmt(lux, 0, "lx"), lux ? "lux" : "")}
        ${this._tile(this._t("co2"), this._fmt(co2, 0, "ppm"), co2 !== null && co2 >= this._config.co2_warning! ? "warn" : "")}
        ${this._tile(this._t("voc"), this._fmt(voc), vocCls)}
        ${this._tile(this._t("nox"), this._fmt(nox), noxCls)}
        ${this._tile(this._t("knock"), this._knockText(), "accent")}
      </div>
      ${this._renderCharts()}
    `;
  }

  private async _maybeLoadHistory() {
    if (this._historyLoading || !this.hass) return;
    if (this._history && Date.now() - this._history.end < 5 * 60 * 1000) return;
    if (this._historyError && this._history === null && this._tick % 60 !== 0) return;
    this._historyLoading = true;
    const ids = [
      ...["temperature", "humidity", "co2", "voc_index", "illuminance"].map((n) => this._id("sensor", n)),
      this._id("binary_sensor", "presence"),
      this._id("event", "knock"),
    ];
    try {
      this._history = await loadHistory(this.hass, ids);
      this._historyError = false;
    } catch (e) {
      console.warn("horus-card: history", e);
      this._historyError = true;
    } finally {
      this._historyLoading = false;
    }
  }

  private _axis(h: History) {
    const marks = dayMarks(h.start, h.end, 100);
    return html`<div class="axis">
      <span style="left:0">${this._t("hours_ago", { n: 24 })}</span>
      ${marks
        .filter((m) => m.x > 8 && m.x < 92)
        .map((m) => html`<span style="left:${m.x}%">${m.hour === 0 ? this._t("midnight") : this._t("noon")}</span>`)}
      <span style="left:100%">${this._t("now")}</span>
    </div>`;
  }

  private _gridLines() {
    return svg`<line x1="0" x2=${CW} y1=${CH / 3} y2=${CH / 3} stroke="var(--hc-line)" />
      <line x1="0" x2=${CW} y1=${(CH * 2) / 3} y2=${(CH * 2) / 3} stroke="var(--hc-line)" />`;
  }

  private _renderCharts() {
    const h = this._history;
    if (!h) {
      return html`<div class="empty">${this._historyError ? this._t("no_history") : this._t("loading")}</div>`;
    }
    const n = (name: string) => h.num[this._id("sensor", name)] || [];
    const temp = n("temperature");
    const hum = n("humidity");
    const co2 = n("co2");
    const voc = n("voc_index");
    const lux = n("illuminance");
    const warn = this._config.co2_warning!;

    const tS = autoScale(temp, 2);
    const hS = autoScale(hum, 10);
    const cS: Scale = { min: 400, max: Math.max(warn * 1.4, ...co2.map((p) => p.v * 1.1)) };
    const vS: Scale = { min: 0, max: Math.max(250, ...voc.map((p) => p.v * 1.1)) };
    const lS: Scale = { min: 1, max: Math.max(1000, ...lux.map((p) => p.v * 1.2)), log: true };
    const warnY = yFor(warn, cS, CH);

    const LH = 58; // light area height, presence strip below
    const presence = onRanges(h.raw[this._id("binary_sensor", "presence")], h.start, h.end);
    const knocks = (h.raw[this._id("event", "knock")] || [])
      .map((e) => Date.parse(e.s) || e.t)
      .filter((tm) => tm >= h.start);
    const x = (tm: number) => ((tm - h.start) / (h.end - h.start)) * CW;

    const chart = (content: unknown, label: string) =>
      html`<svg class="chart" viewBox="0 0 ${CW} ${CH}" preserveAspectRatio="none" role="img" aria-label=${label}>
        ${content}
      </svg>`;

    return html`
      <div class="chart-box">
        <div class="chart-head">
          ${this._t("chart_climate")}
          <div class="legend">
            <span style="--c:#ff9f43">${this._t("temperature")}</span>
            <span style="--c:#4ea1ff">${this._t("humidity")}</span>
          </div>
        </div>
        ${chart(
          svg`${this._gridLines()}
            <path d=${linePath(hum, h.start, h.end, hS, CW, CH)} fill="none" stroke="#4ea1ff" stroke-width="2" />
            <path d=${linePath(temp, h.start, h.end, tS, CW, CH)} fill="none" stroke="#ff9f43" stroke-width="2" />`,
          this._t("chart_climate"),
        )}
        ${this._axis(h)}
      </div>

      <div class="chart-box">
        <div class="chart-head">
          ${this._t("chart_air")}
          <div class="legend">
            <span style="--c:#66bb6a">CO₂ (SCD41)</span>
            <span style="--c:#c792ea">${this._t("voc")} (SGP41)</span>
          </div>
        </div>
        <div style="position:relative">
          ${chart(
            svg`<rect x="0" y="0" width=${CW} height=${warnY} fill="var(--hc-warn)" fill-opacity="0.12" />
              <line x1="0" x2=${CW} y1=${warnY} y2=${warnY} stroke="var(--hc-warn)" stroke-dasharray="4 4" />
              <path d=${areaPath(co2, h.start, h.end, cS, CW, CH)} fill="#66bb6a" fill-opacity="0.22"
                stroke="#66bb6a" stroke-width="2" />
              <path d=${linePath(voc, h.start, h.end, vS, CW, CH)} fill="none" stroke="#c792ea" stroke-width="2" />`,
            this._t("chart_air"),
          )}
          ${warnY > 12
            ? html`<div class="small warn" style="position:absolute;left:4px;top:2px">
                ${this._t("ventilate", { n: warn })}
              </div>`
            : nothing}
        </div>
        ${this._axis(h)}
      </div>

      <div class="chart-box">
        <div class="chart-head">
          ${this._t("chart_light")}
          <div class="legend">
            <span style="--c:var(--hc-lux)">${this._t("light")}</span>
            <span style="--c:#66bb6a">${this._t("presence")}</span>
            <span style="--c:var(--hc-accent)">${this._t("knock")}</span>
          </div>
        </div>
        ${chart(
          svg`<path d=${areaPath(lux, h.start, h.end, lS, CW, LH)} fill="var(--hc-lux)" fill-opacity="0.18"
              stroke="var(--hc-lux)" stroke-width="2" />
            ${presence.map(
              (r) =>
                svg`<rect x=${x(r.from)} y=${LH + 4} width=${Math.max(2, x(r.to) - x(r.from))} height="7" rx="3.5"
                  fill="#66bb6a" />`,
            )}
            ${knocks.map(
              (tm) => svg`<circle cx=${x(tm)} cy=${LH + 7.5} r="4" fill="var(--hc-accent)" stroke="var(--hc-bg)"
                stroke-width="2" />`,
            )}`,
          this._t("chart_light"),
        )}
        ${this._axis(h)}
      </div>
    `;
  }

  // ---- IR tab ----
  private _irDevice(): string {
    return this._config.esphome_name || this._config.device!;
  }

  /** Listen for esphome.horus_ir_received. Needs an admin user; otherwise the text sensor is used. */
  private _subscribeIr() {
    if (this._irSubscribed || !this.hass?.connection) return;
    this._irSubscribed = true;
    this._irUnsub = this.hass.connection.subscribeEvents((ev) => {
      if (ev.data.device && ev.data.device !== this._irDevice()) return;
      const code = codeFromEvent(ev.data, Date.parse(ev.time_fired) || Date.now());
      if (code) {
        this._irEvent = code;
        this._irYaml = "";
        this._irNote = "";
      }
    }, "esphome.horus_ir_received"); // fixed name in the firmware; several devices are told apart by data.device
    this._irUnsub.catch((e) => {
      console.warn("horus-card: can't subscribe to IR events, using the text sensor", e);
      this._irEventsFailed = true;
      this.requestUpdate();
    });
  }

  /** Newest code: from the event, or parsed from "Last IR code" */
  private _irCode(): IrCode | null {
    const sensor = this._st(this._id("sensor", "last_ir_code"));
    let fromSensor: IrCode | null = null;
    if (sensor && sensor.state && !["unknown", "unavailable", ""].includes(sensor.state)) {
      fromSensor = codeFromSummary(sensor.state, Date.parse(sensor.last_changed));
    }
    const ev = this._irEvent;
    if (ev && (!fromSensor || ev.summary === fromSensor.summary || ev.time >= fromSensor.time - 2000)) return ev;
    return fromSensor;
  }

  private async _irToggleLearn() {
    const sw = this._id("switch", "ir_learn_mode");
    await this.hass!.callService("switch", this._st(sw)?.state === "on" ? "turn_off" : "turn_on", { entity_id: sw });
  }

  private async _irSend(c: IrCode) {
    const call = sendCall(c);
    try {
      await this.hass!.callService("esphome", `${this._irDevice()}_${call.service}`, call.data);
      this._irNote = this._t("ir_sent");
    } catch (e) {
      this._irNote = `${this._t("ir_send_failed")} ${(e as Error)?.message || ""}`;
    }
  }

  private async _irCopy() {
    const text = this._irYaml;
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      // Clipboard API needs HTTPS; fall back to selecting the text area
      const ta = this.renderRoot.querySelector("textarea.yaml") as HTMLTextAreaElement | null;
      if (ta) {
        ta.focus();
        ta.select();
        try {
          ok = document.execCommand("copy");
        } catch {
          ok = false;
        }
      }
    }
    this._irNote = ok ? this._t("ir_copied") : this._t("ir_copy_manual");
  }

  private _renderIr() {
    const learn = this._st(this._id("switch", "ir_learn_mode"));
    const learning = learn?.state === "on";
    const code = this._irCode();
    const complete = code ? isComplete(code) : false;
    const rawWithoutTimings = code?.protocol === "raw" && !complete;
    if (!learn && !this._st(this._id("sensor", "last_ir_code"))) {
      return html`<div class="lbl">${this._t("ir_no_firmware")}</div>`;
    }
    return html`
      <div class="row wrap">
        <button class="btn ${learning ? "on" : ""}" ?disabled=${!learn} @click=${this._irToggleLearn}>
          ${learning ? this._t("ir_learn_stop") : this._t("ir_learn")}
        </button>
        <div class="hint">${learning ? this._t("ir_learn_hint") : ""}</div>
      </div>
      <div class="tile">
        <div class="lbl">${this._t("ir_last")}</div>
        <div class="val mono">${code ? code.summary : "—"}</div>
        ${code
          ? html`<div class="small">${code.protocol.toUpperCase()} · ${relativeTime(this._lang, code.time)}</div>`
          : nothing}
      </div>
      ${code?.protocol === "raw" && complete
        ? html`<div class="small">${this._t("ir_raw_hint", { n: code.raw!.length })}</div>`
        : nothing}
      ${rawWithoutTimings
        ? html`<div class="small warn">
            ${this._irEventsFailed ? this._t("ir_raw_admin") : this._t("ir_raw_need_event")}
          </div>`
        : nothing}
      ${code
        ? html`
            <label class="lbl" for="irname">${this._t("ir_name")}</label>
            <input id="irname" class="field" type="text" placeholder=${this._t("ir_name_placeholder")}
              .value=${this._irName}
              @input=${(e: Event) => {
                this._irName = (e.target as HTMLInputElement).value;
                if (this._irYaml) this._irYaml = buildYaml(code, this._irName);
              }} />
            <div class="row wrap">
              <button class="btn" ?disabled=${!complete} @click=${() => this._irSend(code)}>${this._t("ir_send_test")}</button>
              <button class="btn on" ?disabled=${!complete}
                @click=${() => {
                  this._irYaml = buildYaml(code, this._irName);
                  this._irNote = "";
                }}>${this._t("ir_create")}</button>
              <div class="hint">${this._irNote}</div>
            </div>
          `
        : nothing}
      ${this._irYaml
        ? html`
            <div class="small">${this._t("ir_paste_hint")}</div>
            <textarea class="field yaml mono" readonly rows=${Math.min(18, this._irYaml.split("\n").length)}
              .value=${this._irYaml}></textarea>
            <div class="row"><button class="btn" @click=${this._irCopy}>${this._t("ir_copy")}</button></div>
          `
        : nothing}
    `;
  }

  // ---- radar tab ----
  private _targets() {
    return [1, 2, 3]
      .map((n) => ({
        n,
        x: this._val(this._id("sensor", `target_${n}_x`)),
        y: this._val(this._id("sensor", `target_${n}_y`)),
        d: this._val(this._id("sensor", `target_${n}_distance`)),
      }))
      .filter((p) => p.x !== null && p.y !== null && (p.x !== 0 || p.y !== 0)) as {
      n: number;
      x: number;
      y: number;
      d: number | null;
    }[];
  }

  private _zones(): Zone[] {
    const now = Date.now();
    const zones: Zone[] = [];
    for (let n = 1; n <= 3; n++) {
      const v = (k: string) => this._val(this._id("number", `zone_${n}_${k}`)) ?? 0;
      const [a, b, c, d] = [v("x1"), v("y1"), v("x2"), v("y2")];
      const cfg = this._config.zones?.[n - 1] || {};
      let z: Zone = {
        n,
        active: !(a === 0 && b === 0 && c === 0 && d === 0),
        name: cfg.name || this._t("zone", { n }),
        color: cfg.color || ZONE_COLORS[n - 1],
        x1: Math.min(a, c),
        x2: Math.max(a, c),
        y1: Math.min(b, d),
        y2: Math.max(b, d),
        people: this._val(this._id("sensor", `zone_${n}_people`)),
      };
      // Just written: show the new values until ESPHome has confirmed them
      const p = this._pending[n];
      if (p) {
        const same = p.zone.active === z.active && p.zone.x1 === z.x1 && p.zone.x2 === z.x2 && p.zone.y1 === z.y1 && p.zone.y2 === z.y2;
        if (same || now > p.until) delete this._pending[n];
        else z = { ...z, ...p.zone, people: z.people, name: z.name, color: z.color };
      }
      if (this._draft && this._draft.n === n) z = this._draft;
      zones.push(z);
    }
    return zones;
  }

  // mm <-> svg
  private _sx(mm: number): number {
    return OX + (this._config.mirror_x ? -mm : mm) * PX;
  }
  private _sy(mm: number): number {
    return OY - mm * PX;
  }
  private _rect(z: Zone) {
    const xa = this._sx(z.x1);
    const xb = this._sx(z.x2);
    return { x: Math.min(xa, xb), y: this._sy(z.y2), w: Math.abs(xb - xa), h: (z.y2 - z.y1) * PX };
  }

  private _svgPoint(ev: PointerEvent) {
    const el = this.renderRoot.querySelector("svg.radar") as SVGSVGElement;
    const r = el.getBoundingClientRect();
    return { x: ((ev.clientX - r.left) * RADAR_W) / r.width, y: ((ev.clientY - r.top) * RADAR_H) / r.height };
  }

  private _down(ev: PointerEvent, z: Zone, mode: string) {
    ev.stopPropagation();
    this._sel = z.n;
    if (!this._editing || !z.active) return;
    (this.renderRoot.querySelector("svg.radar") as SVGSVGElement).setPointerCapture(ev.pointerId);
    const p = this._svgPoint(ev);
    this._drag = { n: z.n, mode, startX: p.x, startY: p.y, orig: { ...z } };
    this._draft = { ...z };
  }

  private _move = (ev: PointerEvent) => {
    if (!this._drag) return;
    const { mode, startX, startY, orig } = this._drag;
    const p = this._svgPoint(ev);
    const dx = p.x - startX;
    const dy = p.y - startY;
    // Work in screen pixels, then convert back to radar millimetres
    const MIN = 300 * PX;
    const left = OX - ZONE_X_MM * PX;
    const right = OX + ZONE_X_MM * PX;
    const top = Math.max(0, OY - ZONE_Y_MM * PX);
    const cl = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
    const o = this._rect(orig);
    let { x, y, w, h } = o;
    if (mode === "move") {
      x = cl(o.x + dx, left, right - o.w);
      y = cl(o.y + dy, top, OY - o.h);
    } else {
      if (mode.includes("w")) {
        x = cl(o.x + dx, left, o.x + o.w - MIN);
        w = o.x + o.w - x;
      } else {
        w = cl(o.w + dx, MIN, right - o.x);
      }
      if (mode.includes("n")) {
        y = cl(o.y + dy, top, o.y + o.h - MIN);
        h = o.y + o.h - y;
      } else {
        h = cl(o.h + dy, MIN, OY - o.y);
      }
    }
    const sign = this._config.mirror_x ? -1 : 1;
    const xa = ((x - OX) / PX) * sign;
    const xb = ((x + w - OX) / PX) * sign;
    this._draft = {
      ...orig,
      x1: Math.min(xa, xb),
      x2: Math.max(xa, xb),
      y1: (OY - (y + h)) / PX,
      y2: (OY - y) / PX,
    };
  };

  private _up = async () => {
    if (!this._drag || !this._draft) return;
    const z = this._draft;
    const o = this._drag.orig;
    this._drag = null;
    this._draft = null;
    // A plain click (no movement) only selects the zone
    if (Math.abs(z.x1 - o.x1) < 5 && Math.abs(z.x2 - o.x2) < 5 && Math.abs(z.y1 - o.y1) < 5 && Math.abs(z.y2 - o.y2) < 5) return;
    await this._saveZone(z);
  };

  private async _saveZone(z: Zone) {
    const r = (v: number) => Math.round(v / 10) * 10;
    const mm = z.active ? { x1: r(z.x1), y1: r(z.y1), x2: r(z.x2), y2: r(z.y2) } : { x1: 0, y1: 0, x2: 0, y2: 0 };
    this._pending[z.n] = { zone: { ...z, ...mm }, until: Date.now() + 4000 };
    this.requestUpdate();
    await Promise.all(
      Object.entries(mm).map(([k, value]) =>
        this.hass!.callService("number", "set_value", { entity_id: this._id("number", `zone_${z.n}_${k}`), value }),
      ),
    );
  }

  private async _setField(z: Zone, key: "x1" | "y1" | "x2" | "y2", value: number) {
    if (isNaN(value)) return;
    const limit = key.startsWith("x") ? [-ZONE_X_MM, ZONE_X_MM] : [0, ZONE_Y_MM];
    const v = Math.max(limit[0], Math.min(limit[1], Math.round(value)));
    const next = { ...z, [key]: v };
    const norm = {
      ...next,
      x1: Math.min(next.x1, next.x2),
      x2: Math.max(next.x1, next.x2),
      y1: Math.min(next.y1, next.y2),
      y2: Math.max(next.y1, next.y2),
    };
    this._pending[z.n] = { zone: norm, until: Date.now() + 4000 };
    await this.hass!.callService("number", "set_value", { entity_id: this._id("number", `zone_${z.n}_${key}`), value: v });
  }

  private async _addZone() {
    const free = this._zones().find((z) => !z.active);
    if (!free) return; // the LD2450 has 3 zones
    this._sel = free.n;
    this._editing = true;
    await this._saveZone({ ...free, active: true, x1: -500, x2: 500, y1: 1500, y2: 2500 });
  }

  private async _deleteZone(z: Zone) {
    await this._saveZone({ ...z, active: false });
  }

  private _renderRadar() {
    const zones = this._zones();
    const sel = zones.find((z) => z.n === this._sel);
    const targets = this._targets();
    const modeEntity = this._st(this._id("select", "radar_zone_mode"));
    const sin60 = Math.sin(Math.PI / 3);
    const cos60 = Math.cos(Math.PI / 3);
    const arc = (r: number) =>
      `M${OX - r * sin60} ${OY - r * cos60} A${r} ${r} 0 0 1 ${OX + r * sin60} ${OY - r * cos60}`;
    const m = (mm: number) => (mm / 1000).toLocaleString(this._lang, { maximumFractionDigits: 1 });

    const zoneRects = zones
      .filter((z) => z.active)
      .map((z) => {
        const r = this._rect(z);
        const people = z.people === null ? "" : z.people > 0 ? this._t("zone_people", { n: z.people }) : this._t("zone_empty");
        return svg`
          <rect class="zone ${sel?.n === z.n ? "sel" : ""}" x=${r.x} y=${r.y} width=${r.w} height=${r.h} rx="6"
            style="fill:${z.color}33;stroke:${z.color};cursor:${this._editing ? "move" : "pointer"}"
            @pointerdown=${(e: PointerEvent) => this._down(e, z, "move")}></rect>
          <text class="zone-label" x=${r.x + 8} y=${r.y + 18} style="fill:${z.color}">${z.name}</text>
          <text class="zone-label sub" x=${r.x + 8} y=${r.y + 33} style="fill:${z.color}">${people}</text>`;
      });

    let handles: unknown = nothing;
    if (this._editing && sel?.active) {
      const r = this._rect(sel);
      handles = (
        [
          ["nw", r.x, r.y],
          ["ne", r.x + r.w, r.y],
          ["sw", r.x, r.y + r.h],
          ["se", r.x + r.w, r.y + r.h],
        ] as [string, number, number][]
      ).map(
        ([mode, hx, hy]) => svg`<rect class="handle" x=${hx - 7} y=${hy - 7} width="14" height="14" rx="2"
          style="cursor:${mode === "nw" || mode === "se" ? "nwse-resize" : "nesw-resize"}"
          @pointerdown=${(e: PointerEvent) => this._down(e, sel, mode)}></rect>`,
      );
    }

    return html`
      <div class="row wrap">
        <button class="btn ${this._editing ? "on" : ""}" @click=${() => (this._editing = !this._editing)}>
          ${this._editing ? this._t("done") : this._t("edit_zones")}
        </button>
        <button class="btn" ?disabled=${zones.every((z) => z.active)} @click=${this._addZone}>${this._t("add_zone")}</button>
        <button class="btn red" ?disabled=${!sel?.active} @click=${() => sel && this._deleteZone(sel)}>
          ${this._t("delete")}
        </button>
        ${modeEntity
          ? html`<select class="btn" aria-label=${this._t("zone_mode")}
              @change=${(e: Event) =>
                this.hass!.callService("select", "select_option", {
                  entity_id: modeEntity.entity_id,
                  option: (e.target as HTMLSelectElement).value,
                })}>
              ${(modeEntity.attributes.options as string[] | undefined)?.map(
                (o) => html`<option value=${o} ?selected=${o === modeEntity.state}>${o}</option>`,
              )}
            </select>`
          : nothing}
        <div class="hint">${this._editing ? this._t("edit_hint") : ""}</div>
      </div>
      <svg class="radar" viewBox="0 0 ${RADAR_W} ${RADAR_H}" @pointermove=${this._move} @pointerup=${this._up}
        @pointercancel=${this._up} @pointerdown=${() => (this._sel = this._editing ? this._sel : 0)}>
        <path class="fan" d="${arc(R_PX)} L${OX} ${OY} Z"></path>
        <path class="grid" d=${arc(R_PX / 3)}></path>
        <path class="grid" d=${arc((R_PX * 2) / 3)}></path>
        <line class="grid" x1=${OX} y1=${OY} x2=${OX} y2=${OY - R_PX}></line>
        ${zoneRects} ${handles}
        ${targets.map(
          (p) => svg`<circle class="target-halo" cx=${this._sx(p.x)} cy=${this._sy(p.y)} r="13"></circle>
            <circle class="target" cx=${this._sx(p.x)} cy=${this._sy(p.y)} r="6"></circle>`,
        )}
        <rect class="radar-dev" x=${OX - 11} y=${OY - 2} width="22" height="9" rx="2"></rect>
        <text class="radar-text" x=${OX + 18} y=${OY + 6}>HORUS</text>
      </svg>
      ${sel?.active
        ? html`
            <div class="section-title">${this._t("zone_written", { name: sel.name })}</div>
            <div class="fields">
              ${(["x1", "y1", "x2", "y2"] as const).map(
                (k) => html`<label>${k.toUpperCase()} (mm)
                  <input class="field" type="number" step="10" .value=${String(Math.round(sel[k]))}
                    @change=${(e: Event) => this._setField(sel, k, parseFloat((e.target as HTMLInputElement).value))} />
                </label>`,
              )}
            </div>
          `
        : html`<div class="lbl">${this._t("no_zone")}</div>`}
      <div class="grid3">
        ${[1, 2, 3].map((n) => {
          const p = targets.find((tg) => tg.n === n);
          return html`<div class="tile">
            <div class="lbl">${this._t("target", { n })}</div>
            <div class="text">${p ? `${m(p.x)} m · ${m(p.y)} m` : "—"}</div>
          </div>`;
        })}
      </div>
    `;
  }
}

// The animated angle of the rotating LED frames. Must be registered globally.
try {
  CSS.registerProperty({ name: "--hc-a", syntax: "<angle>", inherits: true, initialValue: "0deg" });
} catch {
  // already registered (card loaded twice) or not supported: frames just don't rotate
}

if (!customElements.get("horus-card")) {
  customElements.define("horus-card", HorusCard);
}

declare global {
  interface Window {
    customCards?: Array<Record<string, unknown>>;
  }
}
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "horus-card")) {
  window.customCards.push({
    type: "horus-card",
    name: "HORUS Card",
    description: "HORUS voice satellite: LED status, sensors, media and radar zones",
    preview: true,
    documentationURL: "https://github.com/Lemaro2211/Horus-Card",
  });
}

console.info(`%c HORUS-CARD %c ${VERSION} `, "color:#fff;background:#4ea1ff;font-weight:700", "color:#4ea1ff");
