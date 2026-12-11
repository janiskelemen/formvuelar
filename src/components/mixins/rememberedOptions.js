import _find from 'lodash/find'

/**
 * Remembers every option a select has seen, keyed by its option key.
 * A remote search replaces the loaded options with its results, so the
 * label of a selected value must not depend on the latest result alone.
 */
export const rememberedOptions = {
  data() {
    return {
      rememberedOptions: {},
    }
  },
  watch: {
    options: {
      handler(options) {
        this.rememberOptions(options)
      },
      immediate: true,
    },
    remoteOptions(options) {
      this.rememberOptions(options)
    },
  },
  methods: {
    rememberOptions(options) {
      if (!Array.isArray(options)) return
      options.forEach((option) => {
        if (option && typeof option === 'object' && option[this.optionKey] !== undefined) {
          this.rememberedOptions[String(option[this.optionKey])] = option
        }
      })
    },
    findOption(key) {
      let option = _find(this.optionsList, (o) => o[this.optionKey] == key)
      if (option) return option
      return key === null || key === undefined ? undefined : this.rememberedOptions[String(key)]
    },
  },
}
