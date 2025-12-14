import { mount } from "@vue/test-utils";
import { beforeEach, describe, expect, test } from "vitest";
import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import ResizeObserverPolyfill from "resize-observer-polyfill";
import Movies from "../../../components/Movies.vue";
import { createPinia, setActivePinia } from "pinia";

const DUMMY_DATA = {
  page: 1,
  per_page: 10,
  total: 2770,
  total_pages: 277,
  data: [
    { Title: "Waterworld", Year: 1995, imdbID: "tt0114898" },
    { Title: "Waterworld", Year: 1995, imdbID: "tt0189200" },
    { Title: "The Making of 'Waterworld'", Year: 1995, imdbID: "tt2670548" },
    {
      Title: "Waterworld 4: History of the Islands",
      Year: 1997,
      imdbID: "tt0161077",
    },
    { Title: "Waterworld", Year: 1997, imdbID: "tt0455840" },
    { Title: "Waterworld", Year: 1997, imdbID: "tt0390617" },
    { Title: "Swordquest: Waterworld", Year: 1983, imdbID: "tt2761086" },
    {
      Title:
        "Behind the Scenes of the Most Fascinating Waterworld on Earth: The Great Backwaters, Kerala.",
      Year: 2014,
      imdbID: "tt5847056",
    },
    { Title: "Louise's Waterworld", Year: 1997, imdbID: "tt0298417" },
    { Title: "Waterworld", Year: 2001, imdbID: "tt0381702" },
  ],
};

const vuetify = createVuetify({ components });
globalThis.ResizeObserver = ResizeObserverPolyfill as any;

describe("Movies component", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  test("component exists", () => {
    const wrapper = mount(Movies, {
      props: {
        movies: DUMMY_DATA.data,
        totalResults: DUMMY_DATA.total,
        loading: false,
      },
      global: {
        plugins: [vuetify],
      },
    });

    expect(wrapper.exists()).toBe(true);
  });

  test("have 10 rows of data", () => {
    const wrapper = mount(Movies, {
      props: {
        movies: DUMMY_DATA.data,
        totalResults: DUMMY_DATA.total,
        loading: false,
      },
      global: {
        plugins: [vuetify],
      },
    });

    const dataRows = wrapper.findAll("tbody tr");
    expect(dataRows).toHaveLength(10);
  });
});
