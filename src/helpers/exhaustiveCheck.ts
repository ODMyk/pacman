export function exhaustiveCheck(x: never, message?: string): never {
  throw new Error(message ?? "Did not expect to get here");
}
