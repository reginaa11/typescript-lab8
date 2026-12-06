export function applyPipeline<A, B>(
  value: A,
  step1: (input: A) => B
): B;
export function applyPipeline<A, B, C>(
  value: A,
  step1: (input: A) => B,
  step2: (input: B) => C
): C;
export function applyPipeline<A, B, C, D>(
  value: A,
  step1: (input: A) => B,
  step2: (input: B) => C,
  step3: (input: C) => D
): D;
export function applyPipeline(
  value: unknown,
  ...steps: Array<(input: never) => unknown>
): unknown {

  let current: unknown = value;
  for (const step of steps) {
    const typedStep = step as (input: unknown) => unknown;
    current = typedStep(current);
  }
  return current;
}

const doubleNumber = (n: number): number => n * 2;
const addTen = (n: number): number => n + 10;
const formatScore = (n: number): string => `Итого: ${n}`;
const exclaim = (text: string): string => `${text}!`;

console.log("Задача 5: applyPipeline");
console.log("1 шаг:", applyPipeline(5, doubleNumber));
console.log("2 шага:", applyPipeline(5, doubleNumber, formatScore));
console.log(
  "3 шага (number -> number -> string -> string):",
  applyPipeline(5, addTen, formatScore, exclaim)
);