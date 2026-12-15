
export function stringToBase64(str: string): string {
  return Buffer.from(str).toString("base64");
}

export function base64ToString(base64: string): string {
  return Buffer.from(base64, "base64").toString("utf-8");
}

