export const createSettingsPanel = (
  onSelectionChange: (values: string[]) => void,
  options: { value: string; label: string }[]
): HTMLDivElement => {
  const panel: HTMLDivElement = document.createElement('div')
  panel.className = 'settings-panel'

  const header: HTMLDivElement = createPanelHeader()
  const content: HTMLDivElement = createPanelContent(onSelectionChange, options)

  panel.append(header, content)
  return panel
}

const createPanelHeader = (): HTMLDivElement => {
  const header: HTMLDivElement = document.createElement('div')
  header.className = 'settings-panel-header'

  const title: HTMLHeadingElement = document.createElement('h3')
  title.textContent = 'Form Settings'

  header.appendChild(title)
  return header
}

const createPanelContent = (
  onSelectionChange: (values: string[]) => void,
  options: { value: string; label: string }[]
): HTMLDivElement => {
  const content: HTMLDivElement = document.createElement('div')
  content.className = 'settings-panel-content'

  const description: HTMLParagraphElement = document.createElement('p')
  description.className = 'settings-description'
  description.textContent = 'Tags:'

  // Replace checkboxes with dropdown
  const selectContainer = document.createElement('div')
  selectContainer.className = 'select-container'

  const select = document.createElement('select')
  select.className = 'tag-select'

  // Add default option
  const defaultOption = document.createElement('option')
  defaultOption.value = ''
  defaultOption.textContent = 'Select a tag'
  select.appendChild(defaultOption)

  options.forEach(option => {
    const optionEl = document.createElement('option')
    optionEl.value = option.value
    optionEl.textContent = option.label
    select.appendChild(optionEl)
  })

  const selectedValues: string[] = []

  select.addEventListener('change', () => {
    if (select.value && !selectedValues.includes(select.value)) {
      selectedValues.push(select.value)
      updateSelectedTagsDisplay(selectedTagsDisplay, selectedValues, options)
      select.value = '' // Reset select to default option
    }
  })

  selectContainer.appendChild(select)

  const selectedTagsDisplay = document.createElement('div')
  selectedTagsDisplay.className = 'selected-tags'

  const updateSelectedTagsDisplay = (
    display: HTMLDivElement,
    values: string[],
    allOptions: { value: string; label: string }[]
  ) => {
    display.innerHTML = ''

    if (values.length === 0) {
      display.innerHTML = '<span class="no-tags">No tags selected</span>'
      return
    }

    values.forEach(value => {
      const option = allOptions.find(opt => opt.value === value)
      if (!option) return

      const tag = document.createElement('div')
      tag.className = 'selected-tag'

      const tagText = document.createElement('span')
      tagText.textContent = option.label

      const removeButton = document.createElement('button')
      removeButton.className = 'remove-tag'
      removeButton.innerHTML = '&times;'
      removeButton.addEventListener('click', () => {
        const index = selectedValues.indexOf(value)
        if (index !== -1) {
          selectedValues.splice(index, 1)
        }

        updateSelectedTagsDisplay(display, selectedValues, allOptions)
      })

      tag.append(tagText, removeButton)
      display.appendChild(tag)
    })
  }

  updateSelectedTagsDisplay(selectedTagsDisplay, selectedValues, options)

  const applyButton = document.createElement('button')
  applyButton.className = 'apply-button'
  applyButton.textContent = 'Apply'
  applyButton.addEventListener('click', () => {
    onSelectionChange(selectedValues)
  })

  content.append(description, selectContainer, selectedTagsDisplay, applyButton)
  return content
}
