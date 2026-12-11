import { mount } from '@vue/test-utils'
import { FvlTagSelect } from '@/formvuelar'

const options = [
  { id: 1, name: 'Anna' },
  { id: 2, name: 'Ben' },
  { id: 3, name: 'Clara' },
  { id: 4, name: 'Dora' },
]

const highlightedAfterOpeningAndPressingDown = async (modelValue) => {
  const wrapper = mount(FvlTagSelect, {
    attachTo: document.body,
    props: { name: 'users', options, optionKey: 'id', optionValue: 'name', searchKeys: ['name'], modelValue },
  })
  wrapper.vm.open()
  await wrapper.vm.$nextTick()
  await wrapper.vm.$nextTick()

  await wrapper.get('.fvl-search-select-dropdown-input').trigger('keydown', { key: 'ArrowDown' })
  const highlighted = wrapper.find('.fvl-search-select-dropdown-option-highlighted')
  const text = highlighted.exists() ? highlighted.text() : null
  wrapper.unmount()
  return text
}

describe('tag select keyboard navigation', () => {
  it.each([
    ['nothing', [], 'Anna'],
    ['one option', [1], 'Ben'],
    ['several options', [1, 3], 'Ben'],
  ])('highlights the first listed option on the first arrow down with %s selected', async (_, modelValue, first) => {
    expect(await highlightedAfterOpeningAndPressingDown(modelValue)).toBe(first)
  })

  it('does not select anything on enter when no option is highlighted', async () => {
    const wrapper = mount(FvlTagSelect, {
      attachTo: document.body,
      props: { name: 'users', options, optionKey: 'id', optionValue: 'name', searchKeys: ['name'], modelValue: [1] },
    })
    wrapper.vm.open()
    await wrapper.vm.$nextTick()
    await wrapper.vm.$nextTick()

    await wrapper.get('.fvl-search-select-dropdown-input').trigger('keydown', { key: 'Enter' })

    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    wrapper.unmount()
  })
})
