<template>
  <v-container>
    <v-row>
      <v-col>
        <h1 class="text-center">All Movies</h1>
        <Movies
          @update:options="fetchMovies"
          :movies="movies"
          :totalResults="totalResults"
          :loading="loading"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts" setup>
import { useAppStore } from "@/stores/app";
import { useSnackbarStore } from "@/stores/snackbar";
import type { Movie } from "@/types/movie";
import axios from "axios";

const snackbar = useSnackbarStore();

const movies = ref<Movie[]>([]);
const totalResults = ref(0);
const loading = ref(false);

const fetchMovies = async (data: {
  page: number;
  search: { Title: string; Year: string };
}) => {
  const searchTitle = data.search.Title.trim();
  const searchYear = data.search.Year.trim();
  loading.value = true;
  try {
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
          page: data.page,
        },
      }
    );
    movies.value = response.data.data?.map((movie: any) => ({
      ...movie,
      isFavourite: useAppStore().isMovieLiked(movie.imdbID),
    })) as Movie[];
    totalResults.value = response.data.total;

    if (data.page === 2) {
      // demo error only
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
</script>
