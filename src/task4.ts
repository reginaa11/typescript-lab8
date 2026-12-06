export function addTag(tags: readonly string[], tag: string): string[] {
  if (tags.includes(tag)) {
    return [...tags];
  }
  return [...tags, tag];
}

export function removeTag(tags: readonly string[], tag: string): string[] {
  return [...tags.filter((item) => item !== tag)];
}

export function mergeTags(
  first: readonly string[],
  second: readonly string[]
): string[] {
  const result: string[] = [];

  for (const tag of [...first, ...second]) {
    if (!result.includes(tag)) {
      result.push(tag);
    }
  }

  return [...result];
}

console.log("Задача 4: Иммутабельные операции с тегами");
const initialTags: readonly string[] = ["vue", "pinia", "vue"];
const moreTags: readonly string[] = ["pinia", "router", "Vue"];

const afterAddExisting = addTag(initialTags, "vue");
const afterAddNew = addTag(initialTags, "typescript");
const afterRemove = removeTag(afterAddNew, "vue");
const merged = mergeTags(initialTags, moreTags);

console.log("Исходный initialTags:", initialTags);
console.log("Исходный moreTags:", moreTags);
console.log("addTag (уже есть 'vue'):", afterAddExisting);
console.log("addTag (новый 'typescript'):", afterAddNew);
console.log("removeTag (удаляем только 'vue', 'Vue' остаётся):", afterRemove);
console.log("mergeTags (порядок первого появления, без дублей):", merged);