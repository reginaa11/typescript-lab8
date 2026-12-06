export function formatInput(value: number): string;
export function formatInput(value: string): string;
export function formatInput(value: Date): string;
export function formatInput(value: number | string | Date): string {
  if (value instanceof Date) {
    return value.toISOString();
  }

  switch (typeof value) {
    case "number":
      return value.toFixed(2);
    case "string":
      return value.trim();
    default: {
      const exhaustiveCheck: never = value;
      throw new Error(`Неподдерживаемый тип значения: ${String(exhaustiveCheck)}`);
    }
  }
}

console.log("Задача 1: formatInput ");
console.log("number:", formatInput(42.5));
console.log("string:", JSON.stringify(formatInput("   привет из TypeScript   ")));
console.log("Date:", formatInput(new Date("2026-12-06T12:00:00.000Z")));