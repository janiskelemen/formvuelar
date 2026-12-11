/**
 * Closes an open dropdown on Escape and keeps the event from reaching
 * surrounding listeners, such as a modal that closes on Escape.
 * A closed dropdown lets Escape through.
 */
export const closeOnEscape = {
  methods: {
    closeOnEscape(event) {
      if (!this.isOpen) return
      event.stopPropagation()
      event.preventDefault()
      this.close()
    },
  },
}
