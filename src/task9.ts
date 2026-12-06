type PlainObject = Record<string, unknown>;

export type DeepReadonly<T> = T extends (infer U)[]
  ? readonly DeepReadonly<U>[]
  : T extends readonly (infer U)[]
    ? readonly DeepReadonly<U>[]
    : T extends PlainObject
      ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
      : T;

function isPlainObject(value: unknown): value is PlainObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function deepFreeze<T>(obj: T): DeepReadonly<T> {
  if (Array.isArray(obj)) {
    for (const element of obj) {
      deepFreeze(element);
    }
    Object.freeze(obj);
    return obj as DeepReadonly<T>;
  }

  if (isPlainObject(obj)) {
    for (const key of Object.keys(obj)) {
      deepFreeze(obj[key]);
    }
    Object.freeze(obj);
    return obj as DeepReadonly<T>;
  }

  return obj as DeepReadonly<T>;
}

interface ModulePlan {
  name: string;
  lessons: { title: string; durationMin: number }[];
}

interface CourseConfig {
  title: string;
  meta: {
    version: number;
    published: boolean;
  };
  modules: ModulePlan[];
}

const rawConfig: CourseConfig = {
  title: "Основы TypeScript",
  meta: {
    version: 1,
    published: false,
  },
  modules: [
    {
      name: "Типы и функции",
      lessons: [{ title: "Перегрузки", durationMin: 25 }],
    },
  ],
};

console.log("Задача 9: DeepReadonly и deepFreeze");
const frozenConfig = deepFreeze(rawConfig);

console.log("Верхний уровень заморожен:", Object.isFrozen(frozenConfig));
console.log("Вложенный объект meta заморожен:", Object.isFrozen(frozenConfig.meta));
console.log("Массив modules заморожен:", Object.isFrozen(frozenConfig.modules));
console.log(
  "Элемент массива modules[0] заморожен:",
  Object.isFrozen(frozenConfig.modules[0])
);
console.log(
  "Вложенный массив lessons заморожен:",
  Object.isFrozen(frozenConfig.modules[0]?.lessons)
);
console.log(
  "Объект внутри lessons заморожен:",
  Object.isFrozen(frozenConfig.modules[0]?.lessons[0])
);
