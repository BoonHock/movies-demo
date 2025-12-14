<template>
  <v-container>
    <v-row>
      <v-col>
        <h1 class="text-center">Favourites</h1>
        <Movies
          @update:options="fetchMovies"
          :movies="movies"
          :totalResults="totalResults"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts" setup>
import { useAppStore } from "@/stores/app";
import type { Movie } from "@/types/movie";

const movies = ref<Movie[]>([]);
const totalResults = ref(0);

const fetchMovies = async (data: {
  page: number;
  search: { Title: string; Year: string };
}) => {
  const searchTitle = data.search.Title.trim();
  const searchYear = data.search.Year.trim();
  const allFavourites = useAppStore().likedMovies.filter((movie) => {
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
  const startIndex = (data.page - 1) * itemsPerPage;
  movies.value = allFavourites.slice(startIndex, startIndex + itemsPerPage);
};
</script>
