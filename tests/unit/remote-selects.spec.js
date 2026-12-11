import { mount } from '@vue/test-utils'
import { FvlSearchSelect, FvlTagSelect } from '@/formvuelar'

const anna = { id: 1, name: 'Anna' }
const ben = { id: 2, name: 'Ben' }
const clara = { id: 3, name: 'Clara' }

const mountSelect = (component, props) =>
  mount(component, {
    props: {
      name: 'users',
      optionKey: 'id',
      optionValue: 'name',
      searchKeys: ['name'],
      searchRemote: true,
      ...props,
    },
  })

const searchRemotely = async (wrapper, query, results) => {
  wrapper.vm.query = query
  wrapper.vm.remoteOptions = results
  await wrapper.vm.$nextTick()
}

describe('remote search selects', () => {
  it('keeps the labels of selected tags after a remote search returns other options', async () => {
    const wrapper = mountSelect(FvlTagSelect, { modelValue: [1] })
    await searchRemotely(wrapper, '', [anna, ben])

    await searchRemotely(wrapper, 'cla', [clara])
    await wrapper.setProps({ modelValue: [1, 3] })

    expect(wrapper.findAll('.fvl-tag-select-item').map((tag) => tag.text())).toEqual(['Anna', 'Clara'])
  })

  it('removes the clicked tag when another selected tag is not in the remote results', async () => {
    const wrapper = mountSelect(FvlTagSelect, { modelValue: [3, 1, 2] })
    await searchRemotely(wrapper, '', [anna, ben])

    await wrapper.findAll('.fvl-tag-select-item-remove')[1].trigger('click')

    expect(wrapper.emitted('update:modelValue').at(-1)).toEqual([[3, 1]])
  })

  it('keeps the label of the selected option after a remote search returns other options', async () => {
    const wrapper = mountSelect(FvlSearchSelect, { modelValue: '1' })
    await searchRemotely(wrapper, '', [anna, ben])

    await searchRemotely(wrapper, 'cla', [clara])

    expect(wrapper.get('.fvl-search-select').text()).toBe('Anna')
  })
})
