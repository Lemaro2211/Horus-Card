// Minimal Home Assistant types, only what the card uses.

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed: string;
  last_updated: string;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  language?: string;
  locale?: { language: string };
  themes?: { darkMode?: boolean };
  callService(domain: string, service: string, data?: Record<string, unknown>): Promise<unknown>;
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  connection?: {
    subscribeEvents(
      callback: (ev: { data: Record<string, string>; time_fired: string }) => void,
      eventType: string,
    ): Promise<() => void>;
  };
}

export interface ZoneConfig {
  name?: string;
  color?: string;
}

export interface HorusCardConfig {
  type: string;
  /** Entity prefix: "horus" -> sensor.horus_temperature */
  device?: string;
  title?: string;
  /** main | sensors | radar */
  view?: "main" | "sensors" | "radar" | "ir" | "led";
  /** Media player for the media section, e.g. the Music Assistant player */
  media_player?: string;
  /** Hide the media section on the main card */
  show_media?: boolean;
  /** Where a tap on the main card goes. Without it, the card opens its detail tabs in place. */
  navigation_path?: string;
  /** Names and colours of the three radar zones (the firmware has no names) */
  zones?: ZoneConfig[];
  /** Mirror the radar left/right, if the radar is mounted the other way round */
  mirror_x?: boolean;
  /** ESPHome device name for the IR actions (esphome.<name>_send_ir_nec), default: device */
  esphome_name?: string;
  /** Hide the IR tab */
  show_ir?: boolean;
  /** CO2 level from which the value is shown as a warning (ppm) */
  co2_warning?: number;
  /** CO2 level from which the air quality is "bad" (ppm) */
  co2_alert?: number;
  /** VOC index above which the air quality is "medium" / "bad" */
  voc_warning?: number;
  voc_alert?: number;
  /** Air quality indicator on by default (the toggle on the Sensors tab overrides it per browser) */
  air_quality?: boolean;
  /** false removes the air quality toggle and indicator */
  show_air_quality?: boolean;
  /** Hide the LED tab */
  show_led?: boolean;
  /** Radar heatmap on by default (the toggle overrides it per browser) */
  heatmap?: boolean;
  /** false removes the heatmap and its toggle */
  show_heatmap?: boolean;
  /** Default heatmap range: 1h, 24h, 7d or 30d */
  heatmap_range?: "1h" | "24h" | "7d" | "30d";
  /** Days the Home Assistant recorder keeps (purge_keep_days), limits the heatmap range */
  recorder_days?: number;
}

/** What the LED ring shows, from sensor.<device>_led_state */
export type LedState =
  | "off"
  | "idle"
  | "lamp"
  | "muted"
  | "timer"
  | "no_connection"
  | "listening"
  | "thinking"
  | "replying"
  | "error"
  | "notification"
  | "co2_warning"
  | "co2_alert"
  | "color_picking"
  | "volume"
  | "offline";

/** One point of a history series: time in ms, value */
export interface Point {
  t: number;
  v: number;
}
