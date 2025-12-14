<template>
  <v-data-table-server
    :headers="headers"
    :items="movies"
    :items-length="totalResults"
    :loading="loading"
    @update:options="loadItems"
    :page="page"
    @click:row="rowClicked"
  >
    <template v-slot:thead>
      <tr>
        <td>
          <v-text-field
            v-model="search.Title"
            placeholder="Search title..."
          ></v-text-field>
        </td>
        <td>
          <v-text-field
            v-model="search.Year"
            placeholder="Search year..."
          ></v-text-field>
        </td>
      </tr>
    </template>
    <template v-slot:item.isFavourite="{ item }">
      <v-icon
        @click.stop="
          appStore.toggleLikeMovie(item);
          item.isFavourite = !item.isFavourite;
        "
        :color="item.isFavourite ? 'red' : 'grey'"
        :icon="item.isFavourite ? 'mdi-heart' : 'mdi-heart-outline'"
      ></v-icon>
    </template>
    <template v-slot:no-data><div>No movies found.</div></template>
  </v-data-table-server>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import type { Movie } from "@/types/movie";
import { useAppStore } from "@/stores/app";
import { useSnackbarStore } from "@/stores/snackbar";

const props = withDefaults(
  defineProps<{
    movies: Movie[];
    totalResults: number;
    loading?: boolean;
  }>(),
  {
    movies: () => [],
    totalResults: 0,
    loading: false,
  }
);
const emit = defineEmits(["update:options"]);

const appStore = useAppStore();
const snackbar = useSnackbarStore();

const search = ref({
  Title: "",
  Year: "",
});

watch(
  () => [search.value.Title, search.value.Year],
  () => {
    page.value = 1;
    loadItems();
  }
);

let debounceTimer: number;
const page = ref(1);

const headers = [
  { title: "Title", key: "Title", sortable: false, width: "65%" },
  { title: "Year", key: "Year", sortable: false, width: "15%" },
  { title: "imdbID", key: "imdbID", sortable: false, width: "15%" },
  { title: "", key: "isFavourite", sortable: false, width: "5%" },
];

function loadItems(data?: { page: number }) {
  // Clear existing debounce timer
  if (debounceTimer) {
    clearTimeout(debounceTimer);
  }

  // Set up debounced function call
  debounceTimer = setTimeout(() => {
    page.value = data?.page || 1;
    emit("update:options", { page: page.value, search: search.value });
  }, 500);
}

function rowClicked(_: Event, { item }: { item: Movie }) {
  snackbar.showSnackbar({
    text: `You clicked on "${item.Title}" (${item.Year})`,
  });
}
</script>

<style scoped lang="scss">
:deep(.v-data-table-footer__items-per-page) {
  display: none;
}
</style>
