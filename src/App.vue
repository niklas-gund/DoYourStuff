<script setup lang="ts">
import { useRouter } from "vue-router";
import DYSStore, { TodoItem } from "./store/localStoragePersistor";
import { ref } from "vue";

const newTodoTitle = ref("");

function addTodo() {
  DYSStore.addItem(newTodoTitle.value);
  newTodoTitle.value = "";
}

function itemClicked(item: TodoItem) {
  if (!item.done) {
    playDoneSound();
  }
  DYSStore.toggleItem(item);
}

function playDoneSound() {
  const audio = new Audio("/Ding.mp3");
  audio.play();
}
</script>

<template>
  <main class="container mx-auto bg-slate-200 p-2 h-screen overflow-auto">
    <div>
      Open Items:
      {{ DYSStore.activeTodos.value.filter((e) => !e.done).length }} Closed
      Items:
      {{ DYSStore.activeTodos.value.filter((e) => e.done).length }} Archived:
      {{ DYSStore.archivedTodos.value.length }}
    </div>
    <div class="flex flex-col">
      <div
        v-for="todo in DYSStore.activeTodos.value"
        class="even:bg-slate-400 even:hover:bg-slate-500 odd:bg-white odd:hover:bg-slate-100 p-2 cursor-pointer flex"
        :class="{ 'text-gray-500': todo.done }"
        v-on:click="() => itemClicked(todo)"
      >
        <div>
          <span :class="{ 'line-through': todo.done }">
            {{ todo.title }}
          </span>
        </div>
        <div class="ml-auto gap-4 flex">
          <button v-on:click.stop="() => DYSStore.removeItemByID(todo.id)">
            Delete
          </button>
          <button v-on:click.stop="() => DYSStore.removeItemByID(todo.id)">
            Archive
          </button>
        </div>
      </div>
    </div>
    <form @submit.prevent="addTodo">
      <input
        type="text"
        v-model="newTodoTitle"
        placeholder="New Todo"
        class="border border-black rounded p-2"
      />
      <button class="p-2 rounded bg-green-500 ml-2" type="submit">Add</button>
    </form>
  </main>
</template>

<style></style>
