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
import axios from "axios";
import type { Movie } from "@/types/movie";
import { useAppStore } from "@/stores/app";
import { useSnackbarStore } from "@/stores/snackbar";

const props = withDefaults(
  defineProps<{
    pageType?: "all" | "favourites";
  }>(),
  {
    pageType: "all",
  }
);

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

const movies = ref<Movie[]>([]);
const totalResults = ref(0);
const loading = ref(false);
let debounceTimer: number;
const page = ref(1);

const headers = [
  { title: "Title", key: "Title", sortable: false, width: "65%" },
  { title: "Year", key: "Year", sortable: false, width: "15%" },
  { title: "imdbID", key: "imdbID", sortable: false, width: "15%" },
  { title: "", key: "isFavourite", sortable: false, width: "5%" },
];

const fetchMovies = async () => {
  const searchTitle = search.value.Title.trim();
  const searchYear = search.value.Year.trim();
  loading.value = true;
  try {
    if (props.pageType === "all") {
      const response = await axios.get(
        "https://jsonmock.hackerrank.com/api/movies/search/",
        {
          params: {
            ...(searchTitle
              ? {
                  Title: searchTitle,
                }
              : {}),
            ...(searchYear
              ? {
                  Year: searchYear,
                }
              : {}),
            page: page.value,
          },
        }
      );
      movies.value = response.data.data?.map((movie: any) => ({
        ...movie,
        isFavourite: appStore.isMovieLiked(movie.imdbID),
      })) as Movie[];
      totalResults.value = response.data.total;
    } else {
      const allFavourites = appStore.likedMovies.filter((movie) => {
        const matchesTitle = searchTitle
          ? movie.Title.toLowerCase().includes(searchTitle.toLowerCase())
          : true;
        const matchesYear = searchYear
          ? movie.Year.toString() === searchYear
          : true;
        return matchesTitle && matchesYear;
      });
      totalResults.value = allFavourites.length;
      const itemsPerPage = 10;
      const startIndex = (page.value - 1) * itemsPerPage;
      movies.value = allFavourites.slice(startIndex, startIndex + itemsPerPage);
    }

    if (page.value === 2) {
      throw new Error();
    }
  } catch (error) {
    snackbar.showSnackbar({
      text: "demo error. bla bla bla...",
      color: "error",
      timeout: 3000,
    });
  }
  loading.value = false;
};

function loadItems(data?: { page: number }) {
  console.log("loadItems", data);

  // Clear existing debounce timer
  if (debounceTimer) {
    clearTimeout(debounceTimer);
  }

  // Set up debounced function call
  debounceTimer = setTimeout(() => {
    page.value = data?.page || 1;
    fetchMovies();
  }, 500);
}

function rowClicked(_: Event, { item }: { item: Movie }) {
  console.log("rowClicked", item);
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
