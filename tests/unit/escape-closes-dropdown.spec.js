import { afterEach, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { FvlDatePickerExtended, FvlSearchSelect, FvlTagSelect } from '@/formvuelar'

const selectProps = {
  name: 'users',
  options: [{ id: 1, name: 'Anna' }],
  optionKey: 'id',
  optionValue: 'name',
  searchKeys: ['name'],
}

const components = [
  ['FvlTagSelect', FvlTagSelect, { ...selectProps, modelValue: [1] }, '.fvl-search-select-dropdown-input'],
  ['FvlSearchSelect', FvlSearchSelect, { ...selectProps, modelValue: '1' }, '.fvl-search-select-dropdown-input'],
  ['FvlDatePickerExtended', FvlDatePickerExtended, { name: 'period', modelValue: '' }, '.fvl-date-picker-extended-preset-item'],
]

describe('escape in dropdowns', () => {
  let escapesReachingDocument
  const countEscape = (event) => event.key === 'Escape' && escapesReachingDocument++

  beforeEach(() => {
    escapesReachingDocument = 0
    document.addEventListener('keydown', countEscape)
  })

  afterEach(() => {
    document.removeEventListener('keydown', countEscape)
  })

  it.each(components)('%s closes its open dropdown without passing escape on', async (_, component, props, target) => {
    const wrapper = mount(component, { attachTo: document.body, props })
    await wrapper.setData({ isOpen: true })

    await wrapper.get(target).trigger('keydown', { key: 'Escape' })

    expect(wrapper.vm.isOpen).toBe(false)
    expect(escapesReachingDocument).toBe(0)
    wrapper.unmount()
  })

  it.each(components)('%s passes escape on while its dropdown is closed', async (_, component, props, target) => {
    const wrapper = mount(component, { attachTo: document.body, props })

    await wrapper.get(target).trigger('keydown', { key: 'Escape' })

    expect(escapesReachingDocument).toBe(1)
    wrapper.unmount()
  })
})
