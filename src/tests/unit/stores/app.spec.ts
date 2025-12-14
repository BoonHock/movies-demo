import { describe, it, expect, beforeEach } from "vitest";
import { setActivePinia, createPinia } from "pinia";
import { useAppStore } from "../../../stores/app";
import type { Movie } from "../../../types/movie";

describe("appStore", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it("should have empty likedMovies array initially", () => {
    const store = useAppStore();
    expect(store.likedMovies).toEqual([]);
  });

  it("should add movie to liked movies", () => {
    const store = useAppStore();
    const movie: Movie = {
      Title: "The Hidden Secrets of Harry Potter",
      Year: 2007,
      imdbID: "tt1065088",
      isFavourite: false,
    };

    store.toggleLikeMovie(movie);
    expect(store.likedMovies).toHaveLength(1);
    expect(store.isMovieLiked("tt1065088")).toBe(true);
  });

  it("should remove movie from liked movies when toggled again", () => {
    const store = useAppStore();
    const movie: Movie = {
      Title: "The Hidden Secrets of Harry Potter",
      Year: 2007,
      imdbID: "tt1065088",
      isFavourite: false,
    };

    store.toggleLikeMovie(movie);
    store.toggleLikeMovie(movie);
    expect(store.likedMovies).toHaveLength(0);
    expect(store.isMovieLiked("tt1065088")).toBe(false);
  });
});
