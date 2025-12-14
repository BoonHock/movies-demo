// Utilities
import type { Movie } from "@/types/movie";
import { defineStore } from "pinia";

export const useAppStore = defineStore("app", {
  state: () => ({
    likedMovies: [] as Movie[],
  }),
  actions: {
    toggleLikeMovie(movie: Movie) {
      console.log("toggleLikeMovie", movie);
      const index = this.likedMovies.findIndex(
        (m) => m.imdbID === movie.imdbID
      );
      if (index === -1) {
        this.likedMovies.push(movie);
      } else {
        this.likedMovies.splice(index, 1);
      }
    },
  },
  getters: {
    isMovieLiked: (state) => {
      return (imdbID: string) =>
        state.likedMovies.some((movie) => movie.imdbID === imdbID);
    },
  },
});
