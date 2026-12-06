export interface Repository<T extends { id: string }> {
  create(item: T): T;
  findById(id: string): T | undefined;
  update(id: string, changes: Partial<Omit<T, "id">>): T | undefined;
  delete(id: string): boolean;
}

export class MemoryRepository<T extends { id: string }> implements Repository<T> {
  private readonly items = new Map<string, T>();

  create(item: T): T {
    if (this.items.has(item.id)) {
      throw new Error(`Запись с id "${item.id}" уже существует.`);
    }
    this.items.set(item.id, item);
    return item;
  }

  findById(id: string): T | undefined {
    return this.items.get(id);
  }

  update(id: string, changes: Partial<Omit<T, "id">>): T | undefined {
    const existing = this.items.get(id);
    if (!existing) {
      return undefined;
    }

    const updated: T = {
      ...existing,
      ...changes,
      id: existing.id,
    };

    this.items.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.items.delete(id);
  }
}

export interface Book {
  id: string;
  title: string;
  author: string;
  pages: number;
}

console.log("Задача 8: MemoryRepository для Book");
const bookRepo = new MemoryRepository<Book>();

const createdBook = bookRepo.create({
  id: "book-1",
  title: "Программирование на TypeScript",
  author: "Борис Черный",
  pages: 380,
});
console.log("Создана книга:", createdBook);
console.log("Поиск по id 'book-1':", bookRepo.findById("book-1"));

const updatedBook = bookRepo.update("book-1", { pages: 400, title: "TypeScript: практика" });
console.log("Обновлённая книга:", updatedBook);
console.log("Обновление несуществующей записи:", bookRepo.update("missing-id", { pages: 100 }));

try {
  bookRepo.create({
    id: "book-1",
    title: "Дубликат",
    author: "Автор",
    pages: 120,
  });
} catch (error) {
  if (error instanceof Error) {
    console.error("Ожидаемая ошибка при дубликате id:", error.message);
  } else {
    throw error;
  }
}

console.log("Удаление существующей книги:", bookRepo.delete("book-1"));
console.log("Удаление повторно / несуществующей:", bookRepo.delete("book-1"));
console.log("Поиск после удаления:", bookRepo.findById("book-1"));