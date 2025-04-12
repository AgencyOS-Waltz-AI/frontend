export const createSettingsPanel = (
  onSelectionChange: (values: string[]) => void,
  options: { value: string; label: string }[]
): HTMLDivElement & {
  updateOptions: (newOptions: { value: string; label: string }[]) => void
} => {
  const panel = document.createElement('div') as HTMLDivElement & {
    updateOptions?: (newOptions: { value: string; label: string }[]) => void
  }
  panel.className = 'settings-panel'

  const header = createPanelHeader()
  const content = createPanelContent(onSelectionChange, options)

  panel.append(header, content)

  // ✅ Attach updateOptions from content to panel
  panel.updateOptions = content.updateOptions

  return panel as HTMLDivElement & {
    updateOptions: (newOptions: { value: string; label: string }[]) => void
  }
}

const createPanelHeader = (): HTMLDivElement => {
  const header = document.createElement('div')
  header.className = 'settings-panel-header'

  const title = document.createElement('h3')
  title.textContent = 'Form Settings'

  header.appendChild(title)
  return header
}

const createPanelContent = (
  onSelectionChange: (values: string[]) => void,
  options: { value: string; label: string }[]
): HTMLDivElement & {
  updateOptions: (newOptions: { value: string; label: string }[]) => void
} => {
  const content = document.createElement('div') as HTMLDivElement & {
    updateOptions?: (newOptions: { value: string; label: string }[]) => void
  }
  content.className = 'settings-panel-content'

  const description = document.createElement('p')
  description.className = 'settings-description'
  description.textContent = 'Tag:'

  const selectContainer = document.createElement('div')
  selectContainer.className = 'select-container'

  const select = document.createElement('select')
  select.className = 'tag-select'

  const updateOptions = (newOptions: { value: string; label: string }[]) => {
    // console.log('Updating options with:', newOptions)
    select.innerHTML = ''
    const defaultOption = document.createElement('option')
    defaultOption.value = ''
    defaultOption.textContent = 'Select a tag'
    select.appendChild(defaultOption)
    select.disabled = false

    newOptions.forEach(option => {
      const optionEl = document.createElement('option')
      optionEl.value = option.value
      optionEl.textContent = option.label
      optionEl.dataset.name = option.label
      select.appendChild(optionEl)
    })

    // Quick re-render hack to ensure UI updates properly
    select.style.display = 'none'
    setTimeout(() => {
      select.style.display = ''
    }, 0)
  }

  updateOptions(options)

  select.addEventListener('change', () => {
    if (select.value) {
      const selectedOption = select.options[select.selectedIndex]
      const tagName =
        selectedOption.dataset.name || selectedOption.textContent || ''

      localStorage.setItem('emailCampaignTagId', select.value)
      localStorage.setItem('selectedTagName', tagName)

      const formattedTag = {
        emailCampaignTagId: select.value,
        tagName: tagName
      }
      localStorage.setItem('formattedTag', JSON.stringify(formattedTag))

      onSelectionChange([select.value])
    } else {
      localStorage.removeItem('selectedTagId')
      localStorage.removeItem('selectedTagName')
      localStorage.removeItem('formattedTag')
      onSelectionChange([])
    }
  })

  selectContainer.appendChild(select)
  content.append(description, selectContainer)

  return Object.assign(content, { updateOptions }) as HTMLDivElement & {
    updateOptions: (newOptions: { value: string; label: string }[]) => void
  }
}
