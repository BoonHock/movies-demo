<template>
  <v-app>
    <router-view />
    <v-snackbar-queue v-model="store.messages"></v-snackbar-queue>
  </v-app>
</template>

<script lang="ts" setup>
import { useSnackbarStore } from "@/stores/snackbar";

const store = useSnackbarStore();
</script>
