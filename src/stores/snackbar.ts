import { defineStore } from "pinia";

interface SnackbarState {
  text: string;
  color?: string;
  variant?: "outlined";
  timeout?: number;
}

export const useSnackbarStore = defineStore("snackbar", {
  state: () => ({
    messages: [] as SnackbarState[],
  }),
  actions: {
    showSnackbar(data: SnackbarState) {
      this.messages.push({
        text: data.text,
        color: data.color,
        variant: data.variant,
        timeout: data.timeout ?? 2000,
      });
    },
  },
});
