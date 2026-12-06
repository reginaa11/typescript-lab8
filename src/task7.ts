export function chunkArray<T>(
  items: readonly T[],
  chunkSize: number
): T[][] {
  if (!Number.isInteger(chunkSize) || chunkSize <= 0) {
    throw new RangeError(
      `Размер блока должен быть положительным целым числом, получено: ${chunkSize}`
    );
  }

  if (items.length === 0) {
    return [];
  }

  const chunks: T[][] = [];
  for (let index = 0; index < items.length; index += chunkSize) {
    chunks.push(items.slice(index, index + chunkSize));
  }

  return chunks;
}

console.log("Задача 7: chunkArray");
const numbers: readonly number[] = [1, 2, 3, 4, 5];
const words: readonly string[] = ["a", "b", "c", "d"];

console.log("Числа с остатком (размер 2):", chunkArray(numbers, 2));
console.log("Строки без остатка (размер 2):", chunkArray(words, 2));
console.log("Пустой массив:", chunkArray([], 3));
console.log("Исходный массив numbers не изменён:", numbers);

const invalidSizes: number[] = [0, -2, 1.5, Number.NaN, Number.POSITIVE_INFINITY];
for (const badSize of invalidSizes) {
  try {
    console.log(chunkArray(numbers, badSize));
  } catch (error) {
    if (error instanceof RangeError) {
      console.error("Ошибка размера блока:", error.message);
    } else {
      throw error;
    }
  }
}