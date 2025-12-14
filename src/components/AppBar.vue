<template>
  <v-app-bar>
    <v-app-bar-title>
      <router-link to="/" class="mx-2" title="Home">
        <v-icon>mdi-home</v-icon>
      </router-link>
      <router-link to="/favourites" class="mx-2" title="Favourites">
        <v-icon>mdi-heart</v-icon>
      </router-link>
    </v-app-bar-title>
    <v-select
      label="Select theme"
      max-width="200px"
      density="compact"
      hide-details
      v-model="selectedTheme"
      theme="underlined"
      :items="options"
    ></v-select>
  </v-app-bar>
</template>

<script lang="ts" setup>
import { useTheme } from "vuetify";

const options = [
  { title: "System", value: "system" },
  { title: "Light", value: "light" },
  { title: "Dark", value: "dark" },
];

const theme = useTheme();
const selectedTheme = ref(theme.isSystem ? "system" : theme.global.name.value);

watch(selectedTheme, (newTheme) => {
  theme.global.name.value = newTheme;
});
</script>

<style scoped lang="scss">
a {
  color: gray;
  text-decoration: none;
}

.router-link-active {
  color: #1976d2;
}
</style>
