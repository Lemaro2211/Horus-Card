// UI texts in English and German. The language follows the Home Assistant user profile.

const en = {
  // LED states
  "led.off": "Off",
  "led.night": "Night mode",
  "led.idle": "Ready",
  "led.lamp": "Lamp",
  "led.muted": "Microphone muted",
  "led.timer": "Timer ringing",
  "led.no_connection": "No connection to Home Assistant",
  "led.listening": "Listening …",
  "led.thinking": "Thinking …",
  "led.replying": "Replying …",
  "led.error": "Error",
  "led.notification": "Notification",
  "led.color_picking": "Picking a colour",
  "led.volume": "Volume",
  "led.offline": "Offline",
  "led.ring": "LED ring",
  hardware_mute: "Hardware mute",
  // values
  temp_short: "Temp.",
  temperature: "Temperature",
  humidity: "Humidity",
  pressure: "Pressure",
  light: "Light",
  co2: "CO₂",
  voc: "VOC index",
  nox: "NOx index",
  knock: "Knocks",
  people_one: "1 person",
  people_other: "{n} people",
  nobody: "Nobody here",
  // media
  nothing_playing: "Nothing playing",
  previous: "Previous",
  next: "Next",
  play: "Play",
  pause: "Pause",
  volume: "Volume",
  // detail
  tab_sensors: "Sensors",
  tab_radar: "Radar & zones",
  online: "Online",
  updated: "Online · {t}",
  back: "Back",
  chart_climate: "Climate · last 24 h",
  chart_air: "Air quality",
  chart_light: "Light & presence",
  ventilate: "Ventilate from {n} ppm",
  midnight: "0:00",
  noon: "12:00",
  now: "now",
  hours_ago: "{n} h ago",
  presence: "Presence",
  loading: "Loading history …",
  no_history: "No history",
  // radar
  targets: "3 targets possible · {n} detected",
  edit_zones: "Edit zones",
  done: "Done",
  add_zone: "+ Zone",
  delete: "Delete",
  edit_hint: "Drag to move, corners to resize",
  zone: "Zone {n}",
  zone_people: "{n} pers.",
  zone_empty: "empty",
  zone_written: "Zone “{name}” · written to ESPHome",
  no_zone: "No zone selected. Tap a zone, or add one with “+ Zone”.",
  target: "Target {n}",
  zone_mode: "Zone mode",
  // IR
  tab_ir: "IR",
  ir_learn: "Learn IR code",
  ir_learn_stop: "Stop learning",
  ir_learn_hint: "Point the remote at HORUS and press a button once",
  ir_last: "Last IR code",
  ir_name: "Name of the button in Home Assistant",
  ir_name_placeholder: "e.g. TV power",
  ir_send_test: "Send test",
  ir_create: "Create config",
  ir_copy: "Copy",
  ir_copied: "Copied",
  ir_copy_manual: "Select the text and copy it by hand",
  ir_sent: "Sent",
  ir_send_failed: "Sending failed:",
  ir_paste_hint: "Paste this under button: in horus.yaml, then install the firmware. HORUS then has a button that sends the code.",
  ir_raw_hint: "Raw code with {n} timings: no known protocol, so the block contains the whole signal. It's long, but works the same. Carrier assumed 38 kHz.",
  ir_raw_need_event:
    "Raw code: the timings only arrive with the event. Enable “Allow the device to perform Home Assistant actions” in the ESPHome device options and learn it again.",
  ir_raw_admin: "Raw code: the timings only arrive with the event, which needs an admin user in Home Assistant.",
  ir_no_firmware: "This HORUS firmware has no IR learn mode yet. Update the firmware from Project-HORUS.",
};

const de: typeof en = {
  "led.off": "Aus",
  "led.night": "Nachtmodus",
  "led.idle": "Bereit",
  "led.lamp": "Lampe",
  "led.muted": "Mikrofon stumm",
  "led.timer": "Timer klingelt",
  "led.no_connection": "Keine Verbindung zu Home Assistant",
  "led.listening": "Hört zu …",
  "led.thinking": "Denkt nach …",
  "led.replying": "Antwortet …",
  "led.error": "Fehler",
  "led.notification": "Benachrichtigung",
  "led.color_picking": "Farbe wählen",
  "led.volume": "Lautstärke",
  "led.offline": "Offline",
  "led.ring": "LED-Ring",
  hardware_mute: "Hardware-Mute",
  temp_short: "Temp.",
  temperature: "Temperatur",
  humidity: "Feuchte",
  pressure: "Luftdruck",
  light: "Licht",
  co2: "CO₂",
  voc: "VOC-Index",
  nox: "NOx-Index",
  knock: "Klopfen",
  people_one: "1 Person",
  people_other: "{n} Personen",
  nobody: "Niemand da",
  nothing_playing: "Nichts läuft",
  previous: "Zurück",
  next: "Weiter",
  play: "Abspielen",
  pause: "Pause",
  volume: "Lautstärke",
  tab_sensors: "Sensoren",
  tab_radar: "Radar & Zonen",
  online: "Online",
  updated: "Online · {t}",
  back: "Zurück",
  chart_climate: "Klima · letzte 24 h",
  chart_air: "Luftqualität",
  chart_light: "Licht & Anwesenheit",
  ventilate: "Lüften ab {n} ppm",
  midnight: "0 Uhr",
  noon: "12 Uhr",
  now: "jetzt",
  hours_ago: "vor {n} h",
  presence: "Anwesenheit",
  loading: "Verlauf wird geladen …",
  no_history: "Kein Verlauf",
  targets: "3 Ziele möglich · {n} erkannt",
  edit_zones: "Zonen bearbeiten",
  done: "Fertig",
  add_zone: "+ Zone",
  delete: "Löschen",
  edit_hint: "Ziehen zum Verschieben, Ecken zum Ändern",
  zone: "Zone {n}",
  zone_people: "{n} Pers.",
  zone_empty: "leer",
  zone_written: "Zone „{name}“ · wird in ESPHome geschrieben",
  no_zone: "Keine Zone gewählt. Zone antippen oder mit „+ Zone“ anlegen.",
  target: "Ziel {n}",
  zone_mode: "Zonenmodus",
  tab_ir: "IR",
  ir_learn: "IR-Code lernen",
  ir_learn_stop: "Lernen beenden",
  ir_learn_hint: "Fernbedienung auf HORUS richten und eine Taste einmal drücken",
  ir_last: "Letzter IR-Code",
  ir_name: "Name des Buttons in Home Assistant",
  ir_name_placeholder: "z. B. TV an/aus",
  ir_send_test: "Test senden",
  ir_create: "Config erstellen",
  ir_copy: "Kopieren",
  ir_copied: "Kopiert",
  ir_copy_manual: "Text markieren und von Hand kopieren",
  ir_sent: "Gesendet",
  ir_send_failed: "Senden fehlgeschlagen:",
  ir_paste_hint: "Unter button: in horus.yaml einfügen und die Firmware installieren. Dann hat HORUS einen Button, der den Code sendet.",
  ir_raw_hint: "Raw-Code mit {n} Zeiten: kein bekanntes Protokoll, deshalb enthält der Block das ganze Signal. Er ist lang, funktioniert aber genauso. Trägerfrequenz 38 kHz angenommen.",
  ir_raw_need_event:
    "Raw-Code: die Zeiten kommen nur mit dem Event. In den ESPHome-Geräteoptionen „Dem Gerät erlauben, Home-Assistant-Aktionen auszuführen“ aktivieren und neu lernen.",
  ir_raw_admin: "Raw-Code: die Zeiten kommen nur mit dem Event, und das braucht einen Admin-Benutzer in Home Assistant.",
  ir_no_firmware: "Diese HORUS-Firmware hat noch keinen IR-Lernmodus. Firmware aus Project-HORUS aktualisieren.",
};

export type TextKey = keyof typeof en;

const LANGS: Record<string, typeof en> = { en, de };

export function language(hassLang?: string): string {
  const l = (hassLang || navigator.language || "en").slice(0, 2).toLowerCase();
  return LANGS[l] ? l : "en";
}

export function t(lang: string, key: TextKey, vars: Record<string, string | number> = {}): string {
  let s = (LANGS[lang] || en)[key] ?? en[key] ?? key;
  for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
  return s;
}

/** "vor 3 min" / "3 min ago" */
export function relativeTime(lang: string, ms: number): string {
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto", style: "short" });
  const s = Math.round((ms - Date.now()) / 1000);
  const a = Math.abs(s);
  if (a < 60) return rtf.format(s, "second");
  if (a < 3600) return rtf.format(Math.round(s / 60), "minute");
  if (a < 86400) return rtf.format(Math.round(s / 3600), "hour");
  return rtf.format(Math.round(s / 86400), "day");
}

/** Compact age for small tiles: "now", "3 min", "2 h", "4 d" */
export function shortAge(lang: string, ms: number): string {
  const s = Math.max(0, (Date.now() - ms) / 1000);
  if (s < 60) return t(lang, "now");
  if (s < 3600) return `${Math.round(s / 60)} min`;
  if (s < 86400) return `${Math.round(s / 3600)} h`;
  return `${Math.round(s / 86400)} d`;
}
