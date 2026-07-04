export class ExaustiveError extends Error {
  constructor(
    value: never,
    message = `Unsupported type: ${value}`
  ) {
    super(message);
  }
}
