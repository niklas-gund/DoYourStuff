import { Ref, ref } from "vue";

export default class DYSStore {
  static activeTodos: Ref<TodoItem[]> = ref([]);
  static archivedTodos: Ref<TodoItem[]> = ref([]);
  static nextID = ref(0);

  static loadData() {
    const active = localStorage.getItem("active");
    const archived = localStorage.getItem("archived");
    if (active) this.activeTodos.value = JSON.parse(active);
    if (archived) this.archivedTodos.value = JSON.parse(archived);
    this.nextID.value =
      Math.max(
        ...this.activeTodos.value.map((e) => e.id),
        ...this.archivedTodos.value.map((e) => e.id),
        this.nextID.value
      ) + 1;
  }

  static addItem(title: string) {
    this.activeTodos.value.push({
      id: this.nextID.value,
      title: title,
      done: false,
    });
    this.nextID.value++;
    this.saveData();
  }

  static editItem(id: number, title: string) {
    const item = this.getItemByID(id);
    item.title = title;
    this.saveData();
  }

  static getItemByID(id: number) {
    const item =
      this.activeTodos.value.find((e) => e.id == id) ||
      this.archivedTodos.value.find((e) => e.id == id);
    if (!item) throw new Error("Item not found");
    return item;
  }

  static removeItemByID(id: number) {
    this.activeTodos.value = this.activeTodos.value.filter((e) => e.id != id);
    this.archivedTodos.value = this.archivedTodos.value.filter(
      (e) => e.id != id
    );
    this.saveData();
  }

  static sortAllAlphabetically() {
    this.activeTodos.value.sort((a, b) => a.title.localeCompare(b.title));
    this.archivedTodos.value.sort((a, b) => a.title.localeCompare(b.title));
    this.saveData();
  }

  static saveData() {
    localStorage.setItem("active", JSON.stringify(this.activeTodos.value));
    localStorage.setItem("archived", JSON.stringify(this.archivedTodos.value));
  }

  static toggleItem(item: TodoItem) {
    item.done = !item.done;
    this.saveData();
  }
}

export type TodoItem = {
  id: number;
  title: string;
  done: boolean;
};
