// IR learn mode: parse received codes, build the ESPHome block and the test-send call.

export type IrProtocol = "nec" | "samsung" | "sony" | "rc5" | "rc6" | "lg" | "panasonic" | "raw";

export interface IrCode {
  protocol: IrProtocol;
  summary: string;
  address?: string; // hex strings as the firmware sends them, e.g. "0x0004"
  command?: string;
  data?: string;
  nbits?: number;
  address2?: string;
  /** Raw timings in µs, + on / - off. Missing if only the text sensor was available. */
  raw?: number[];
  carrier: number;
  /** ms since epoch, when it was received */
  time: number;
}

const PROTOCOLS: IrProtocol[] = ["nec", "samsung", "sony", "rc5", "rc6", "lg", "panasonic", "raw"];

/** From the event esphome.<device>_ir_received */
export function codeFromEvent(data: Record<string, string>, time: number): IrCode | null {
  const protocol = (data.protocol || "").toLowerCase() as IrProtocol;
  if (!PROTOCOLS.includes(protocol)) return null;
  const nbits = parseInt(data.nbits || "", 10);
  const raw =
    protocol === "raw" && data.raw
      ? data.raw
          .split(",")
          .map((v) => parseInt(v, 10))
          .filter((v) => !isNaN(v))
      : undefined;
  return {
    protocol,
    summary: data.summary || protocol,
    address: data.address || undefined,
    command: data.command || undefined,
    data: data.data || undefined,
    nbits: isNaN(nbits) || nbits === 0 ? undefined : nbits,
    address2: data.address_2 || undefined,
    raw,
    carrier: parseInt(data.carrier_frequency || "", 10) || 38000,
    time,
  };
}

/** From the "Last IR code" text sensor, e.g. "NEC addr=0x0004 cmd=0x0008". Raw codes have no timings there. */
export function codeFromSummary(summary: string, time: number): IrCode | null {
  const m = summary.match(/^(\w+)\s*(.*)$/);
  if (!m) return null;
  const protocol = m[1].toLowerCase() as IrProtocol;
  if (!PROTOCOLS.includes(protocol)) return null;
  const f: Record<string, string> = {};
  for (const kv of m[2].matchAll(/(\w+)=(\S+)/g)) f[kv[1]] = kv[2];
  const nbits = parseInt(f.nbits || "", 10);
  return {
    protocol,
    summary,
    address: f.addr,
    command: f.cmd,
    data: f.data,
    nbits: isNaN(nbits) ? undefined : nbits,
    carrier: 38000,
    time,
  };
}

/** Whether the code has everything to build a block / send it */
export function isComplete(c: IrCode): boolean {
  switch (c.protocol) {
    case "raw":
      return !!c.raw && c.raw.length > 0;
    case "samsung":
    case "sony":
    case "lg":
      return !!c.data;
    default:
      return !!c.address && !!c.command;
  }
}

const hexNum = (s: string | undefined) => parseInt(s || "0", 16);

function yamlString(s: string): string {
  return `"${s.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

/**
 * ESPHome block for a template button that sends the code. It's an entry for
 * the existing `button:` section of horus.yaml, so it starts with "  - ".
 */
export function buildYaml(c: IrCode, name: string, transmitterId = "ir_tx"): string {
  const title = name.trim() || "IR button";
  const lines = [
    `  # Learned IR code: ${c.summary}`,
    `  - platform: template`,
    `    name: ${yamlString(title)}`,
    `    icon: mdi:remote`,
    `    on_press:`,
    `      - remote_transmitter.transmit_${c.protocol}:`,
    `          transmitter_id: ${transmitterId}`,
  ];
  const p = (k: string, v: string | number | undefined) => v !== undefined && lines.push(`          ${k}: ${v}`);
  switch (c.protocol) {
    case "nec":
    case "rc5":
    case "rc6":
      p("address", c.address);
      p("command", c.command);
      break;
    case "samsung":
    case "sony":
    case "lg":
      p("data", c.data);
      p("nbits", c.nbits);
      break;
    case "panasonic":
      p("address", c.address);
      p("command", c.command);
      p("nbits", c.nbits);
      if (c.address2 && hexNum(c.address2) !== 0) p("address_2", c.address2);
      break;
    case "raw": {
      p("carrier_frequency", `${Math.round(c.carrier / 1000)}kHz`);
      const raw = c.raw || [];
      lines.push(`          code: [`);
      for (let i = 0; i < raw.length; i += 10) {
        const chunk = raw.slice(i, i + 10).join(", ");
        lines.push(`            ${chunk}${i + 10 < raw.length ? "," : ""}`);
      }
      lines.push(`          ]`);
      break;
    }
  }
  return lines.join("\n") + "\n";
}

/** Service call for "Send test": esphome.<device>_send_ir_<protocol> */
export function sendCall(c: IrCode): { service: string; data: Record<string, unknown> } {
  switch (c.protocol) {
    case "nec":
    case "rc5":
    case "rc6":
      return { service: `send_ir_${c.protocol}`, data: { address: hexNum(c.address), command: hexNum(c.command) } };
    case "samsung":
    case "sony":
    case "lg":
      return { service: `send_ir_${c.protocol}`, data: { data: c.data, nbits: c.nbits ?? 0 } };
    case "panasonic":
      return {
        service: "send_ir_panasonic",
        data: { address: hexNum(c.address), command: c.command, nbits: c.nbits ?? 48, address_2: hexNum(c.address2) },
      };
    default:
      return { service: "send_ir_raw", data: { code: c.raw || [], carrier_frequency: c.carrier } };
  }
}
