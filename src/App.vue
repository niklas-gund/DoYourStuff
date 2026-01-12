<script setup lang="ts">
import { useRouter } from "vue-router";
import DYSStore from "./store/localStoragePersistor";
import { ref } from "vue";

const newTodoTitle = ref("");

function addTodo() {
  DYSStore.addItem(newTodoTitle.value);
  newTodoTitle.value = "";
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
        class="even:bg-slate-400 odd:bg-white p-2"
      >
        <div>
          <span :class="{ 'line-through': todo.done }">
            {{ todo.title }}
          </span>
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
