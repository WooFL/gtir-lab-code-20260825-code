// alpha: greeting helpers for the lab code repository
export function alphaGreeting(name: string): string {
  return `hello, ${name}`;
}

export function alphaShout(name: string): string {
  return alphaGreeting(name).toUpperCase();
}

export const ALPHA_VERSION = "1.0.0";
