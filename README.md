<img src="images/horus-logo.svg" width="120" alt="HORUS logo" align="right">

# HORUS Card

A Home Assistant dashboard card for [HORUS](https://github.com/Lemaro2211/Project-HORUS), the open voice satellite. It shows what the LED ring is doing, the room's sensors and the music, and lets you draw the radar zones with your finger.

<p>
  <img src="images/main-dark.png" width="300" alt="Main card in dark mode, LED frame shows listening">
  <img src="images/main-light.png" width="300" alt="Main card in light mode, LED frame shows a notification">
</p>
<p>
  <img src="images/sensors.png" width="300" alt="Sensors tab with 24 hour charts">
  <img src="images/radar.png" width="300" alt="Radar tab with three zones and two people">
</p>

## What it shows

**Main card**
- **LED frame:** the card's border does what the LED ring does: blue pulse while listening, a running light while thinking, green while replying, red when muted, the notification colour, the idle effect, and so on.
- **Values:** temperature, humidity, CO₂, light. The CO₂ tile also shows the overall air quality: *good*, *ventilate soon* or *ventilate now* (see below).
- **Presence:** how many people the radar sees and in which zones, plus VOC and NOx index.
- **Media:** cover, title, progress, previous / play-pause / next and volume, from any media player (for example Music Assistant).
- **Mute:** the microphones are muted by a hardware switch, so the card only shows it ("Hardware mute"); it can't unmute.
- Tap the card to open the detail tabs.

**Sensors tab:** all values including air pressure, VOC and NOx index and the last knock, plus three 24 h charts: climate, air quality and light with presence and knocks.

**Air quality:** one indicator for CO₂ and the VOC index together; the worse of the two counts. It shows as a coloured pill with an icon and text (so it doesn't rely on colour alone), and the air quality chart gets a yellow and a red band. Switch it off with the *Air quality* toggle on the Sensors tab (remembered per browser); then the card colours CO₂ and VOC separately, as before. NOx isn't part of it: the SGP41's NOx index hints at gases like from a gas stove, not at stale air.

| Level | CO₂ | VOC index |
|---|---|---|
| Good | below `co2_warning` (1000 ppm) | up to `voc_warning` (150) |
| Ventilate soon | from `co2_warning` | above `voc_warning` |
| Ventilate now | from `co2_alert` (1500 ppm) | above `voc_alert` (250) |

If the firmware has the CO₂ warning on the ring (`number.horus_co2_warning` and `_co2_alert`), the card uses those thresholds instead of its own options, so the ring and the card always agree. Change them in the device settings or on the ring's entities.

**Radar & zones tab:** top view of the LD2450 (±60°, 6 m) with the people it tracks. Tap *Edit zones*, then drag a zone to move it or drag its corners to resize it; it's written to ESPHome when you let go. The fields below show the exact values in mm and can be typed into. Up to three zones (the LD2450 limit).

The **heatmap** underneath shows where people were over a time range: last hour, 24 hours, 7 days, 30 days or a custom range (remembered per browser). It's made from the recorder history of the target positions, weighted by how long someone stayed, so a sofa where people sit still for hours shows up strongly. It helps to place the zones where people really are. Ranges longer than the recorder keeps (10 days by default, see `recorder_days`) are greyed out. A loaded heatmap is kept for 5 minutes, so switching tabs doesn't reload it. Targets are anonymous: it shows where, not who.

**LED tab:** set up the ring without leaving the dashboard: idle effect, the colour of *Solid* and of the volume bar (colour wheels that show exactly the colours the ring makes), effect and night brightness, and the switches for night mode, auto brightness, auto night mode and presence. A preview ring shows the current state, and while you change something it shows the result right away; the value is written when you let go. Controls whose entity your firmware doesn't have are hidden.

<img src="images/led.png" width="300" alt="LED tab with preview ring, effect chips, colour wheels and switches">

**IR tab:** learn a code from any remote and turn it into a button. Tap *Learn IR code*, point the remote at HORUS and press the button. The card shows the code (for example `NEC addr=0x0004 cmd=0x0008`), sends it once with *Send test* so you can try it, and *Create config* builds the ESPHome block for a button that sends it. Paste the block under `button:` in `horus.yaml` and install the firmware; HORUS then has that button. The card can't create entities or flash by itself. Known protocols (NEC, Samsung, Sony, RC5, RC6, LG, Panasonic) give a short block; other remotes come as raw timings, which is long but works the same.

<img src="images/ir.png" width="300" alt="IR tab with a learned code and the generated ESPHome block">

The card follows the Home Assistant theme (light, dark and automatic) and the language of your profile (English and German). Animations stop when the system asks for reduced motion.

## Requirements

- Home Assistant 2025.1 or newer
- HORUS with the ESPHome firmware from [Project-HORUS](https://github.com/Lemaro2211/Project-HORUS/tree/main/firmware/esphome), added to Home Assistant through the ESPHome integration

The card works with older HORUS firmware too, but the LED frame is more exact with the **LED state** and **LED color** sensors, the knock tile and chart need the **Knock** event entity, and the IR tab needs **IR learn mode** (all in the firmware since December 2026).

For the IR tab, enable *Allow the device to perform Home Assistant actions* in the ESPHome device options (Settings → Devices & services → ESPHome → HORUS → Configure). Without it, the card still gets known protocols through the **Last IR code** sensor, but not raw codes. Receiving the IR event also needs an admin user.

## Installation

### HACS (recommended)

1. HACS → ⋮ → **Custom repositories** → add `https://github.com/Lemaro2211/Horus-Card`, type **Dashboard**.
2. Search for **HORUS Card**, download it.
3. Reload the browser.

HACS adds the dashboard resource by itself.

### Manual

1. Download `horus-card.js` from the [latest release](https://github.com/Lemaro2211/Horus-Card/releases/latest).
2. Copy it to `<config>/www/horus-card.js`.
3. Settings → Dashboards → ⋮ → **Resources** → add `/local/horus-card.js`, type **JavaScript module**.
4. Reload the browser.

## Configuration

```yaml
type: custom:horus-card
device: horus
title: HORUS living room
media_player: media_player.horus_music_assistant
```

| Option | Default | Description |
|---|---|---|
| `device` | `horus` | Entity prefix. `horus` reads `sensor.horus_temperature` and so on. Change it if your HORUS has another name or you have several. |
| `title` | `HORUS` | Name in the header |
| `view` | `main` | `main`, `sensors`, `radar`, `ir` or `led`. All but `main` show the detail card directly, on that tab. |
| `media_player` | `media_player.<device>` | Player for the media section. With Music Assistant, use the player it creates for HORUS. |
| `show_media` | `true` | `false` hides the media section |
| `navigation_path` | – | Where a tap on the main card goes, for example `/dashboard-room/horus`. Without it, the main card opens the detail tabs in place (with a back arrow). |
| `zones` | Zone 1–3 | Names and colours of the three zones: `- name: Sofa` / `color: "#66bb6a"`. The firmware has no zone names, so they only live here. |
| `mirror_x` | `false` | Mirrors the radar view left/right, if left and right look swapped for how your HORUS stands |
| `show_ir` | `true` | `false` hides the IR tab |
| `esphome_name` | `device` | ESPHome device name for the IR actions (`esphome.<name>_send_ir_nec`), if it differs from the entity prefix |
| `show_led` | `true` | `false` hides the LED tab |
| `co2_warning` | `1000` | CO₂ in ppm from which the air quality is *ventilate soon* (yellow). Only used if the firmware has no **CO2 warning** number. |
| `co2_alert` | `1500` | CO₂ in ppm from which it is *ventilate now* (red). Only used if the firmware has no **CO2 alert** number. |
| `voc_warning` | `150` | VOC index above which it is *ventilate soon* |
| `voc_alert` | `250` | VOC index above which it is *ventilate now* |
| `air_quality` | `true` | Air quality indicator on by default. The toggle on the Sensors tab overrides it per browser. |
| `show_air_quality` | `true` | `false` removes the indicator and its toggle |
| `heatmap` | `true` | Radar heatmap on by default. The toggle on the Radar tab overrides it per browser. |
| `show_heatmap` | `true` | `false` removes the heatmap and its toggle |
| `heatmap_range` | `24h` | Default heatmap range: `1h`, `24h`, `7d` or `30d` |
| `recorder_days` | `10` | How many days your recorder keeps (`purge_keep_days`). Longer heatmap ranges are greyed out. |

More examples are in [`dashboard-example.yaml`](dashboard-example.yaml).

## Entities the card reads

All from the HORUS ESPHome device, with `horus` replaced by your `device`.

| What | Entities |
|---|---|
| Climate | `sensor.horus_temperature`, `_humidity`, `_pressure` |
| Air | `sensor.horus_co2`, `_voc_index`, `_nox_index`; thresholds `number.horus_co2_warning`, `_co2_alert` if present |
| Light | `sensor.horus_illuminance` |
| Presence | `binary_sensor.horus_presence`, `sensor.horus_presence_target_count` |
| Radar targets | `sensor.horus_target_{1..3}_x`, `_y` |
| Zones | `number.horus_zone_{1..3}_{x1,y1,x2,y2}`, `sensor.horus_zone_{1..3}_people`, `select.horus_radar_zone_mode` |
| Mute | `binary_sensor.horus_microphone_muted` |
| Knock | `event.horus_knock` |
| LED | `sensor.horus_led_state`, `sensor.horus_led_color`, `select.horus_led_effect`, `switch.horus_night_mode`; without the LED sensors: `light.horus_led_ring` (its effect) |
| LED tab | `number.horus_solid_color`, `_solid_saturation`, `_volume_color`, `_led_effect_brightness`, `_night_brightness`, `switch.horus_auto_brightness`, `_auto_night_mode`, `_idle_leds_only_when_someone_is_here`, `_idle_effects_in_night_mode` |
| Heatmap | history of `sensor.horus_target_{1..3}_x`, `_y` |
| IR | `switch.horus_ir_learn_mode`, `sensor.horus_last_ir_code`, event `esphome.horus_ir_received` |
| Media | the configured `media_player` |

Writes: `number.set_value` for the zones and LED settings, `select.select_option` for the zone mode and LED effect, `switch` for IR learn mode and the LED switches, `esphome.<name>_send_ir_*` for *Send test*, and `media_player` services for the controls.

### Recorder and the heatmap

The heatmap needs the history of the target X/Y sensors, so keep them in the recorder (Home Assistant records them by default). They change at most once a second while someone moves, and not at all while people sit still or nobody is there. One person moving all the time would be about 170,000 rows a day (roughly 25–35 MB in the default database); in a normal room with a few hours of movement, expect a few MB a day. With the default 10 days, that's usually well under 100 MB.

If you don't want the heatmap, set `show_heatmap: false` and exclude the sensors to save space:

```yaml
recorder:
  exclude:
    entity_globs:
      - sensor.horus_target_*
```

If you keep history longer than 10 days (`recorder: purge_keep_days: 30`), set `recorder_days: 30` in the card so the 30-day range becomes available.

## Trying it without a HORUS

[`test-environment/horus_test_entities.yaml`](test-environment/horus_test_entities.yaml) is a Home Assistant package that creates all entities above (except the knock event and the media player) with test values. Copy it to `<config>/packages/`, enable packages in `configuration.yaml` and restart:

```yaml
homeassistant:
  packages: !include_dir_named packages
```

Then play through the states with `input_select.horus_test_led_state` and the `input_boolean.horus_test_*` switches. Set CO₂ and VOC with `input_number.horus_test_co2` / `_voc` to try the air quality levels. While `input_boolean.horus_test_presence` is on, two test people move around every 10 s, so after a while the heatmap has history to show. Use any existing player as `media_player`. Remove the package before adding the real HORUS, otherwise its entities get a `_2` suffix.

Without Home Assistant at all, [`demo/index.html`](demo/index.html) shows the card with sample data: run `npm run build`, start a web server in the repo (`npx http-server .`) and open `/demo/`. URL parameters: `?led=thinking`, `?theme=light`, `?lang=en`, `?view=radar` (or `sensors`, `ir`, `led`, several separated by commas), `?co2=1200&voc=300`, `?effect=Solid`, `?night=1`.

## Development

```bash
npm install
npm run build      # -> dist/horus-card.js
npm run watch      # rebuild on changes
npm run typecheck
```

The source is TypeScript with [Lit](https://lit.dev) in `src/`, bundled with Rollup into one file. `dist/horus-card.js` is committed, and the CI checks that it matches the source.

Releasing: bump the version in `package.json` and `src/horus-card.ts`, build, commit, then create a GitHub release with a tag like `v0.2.0`. The CI attaches `horus-card.js` to the release, and HACS offers it as an update.

## License

MIT
