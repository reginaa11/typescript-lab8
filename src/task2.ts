export type RGBColor = [number, number, number];

export enum ColorName {
  Red = "Red",
  Green = "Green",
  Blue = "Blue",
}

const COLOR_MAP: Record<ColorName, RGBColor> = {
  [ColorName.Red]: [255, 0, 0],
  [ColorName.Green]: [0, 128, 0],
  [ColorName.Blue]: [0, 0, 255],
};

function assertValidChannel(channel: number, index: number): void {
  if (!Number.isInteger(channel) || channel < 0 || channel > 255) {
    throw new RangeError(
      `Канал RGB под индексом ${index} должен быть целым числом от 0 до 255, получено: ${channel}`
    );
  }
}

export function rgbToHex(color: RGBColor): string {
  color.forEach((channel, index) => assertValidChannel(channel, index));

  const [r, g, b] = color;
  const toHex = (n: number): string => n.toString(16).padStart(2, "0");

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function getColorInfo(name: ColorName): { rgb: RGBColor; hex: string } {
  const rgb: RGBColor = [...COLOR_MAP[name]];
  return {
    rgb,
    hex: rgbToHex(rgb),
  };
}

console.log("Задача 2: RGB и ColorName");
for (const colorName of Object.values(ColorName)) {
  console.log(colorName, getColorInfo(colorName));
}

const invalidSamples: unknown[] = [
  [-1, 10, 20],
  [10, 256, 20],
  [12.5, 0, 0],
];

for (const sample of invalidSamples) {
  try {
    console.log(rgbToHex(sample as RGBColor));
  } catch (error) {
    if (error instanceof RangeError) {
      console.error("Ошибка валидации RGB:", error.message);
    } else {
      throw error;
    }
  }
}