import FontFamilySelector from './selectors/font-family-selector'
import FontSizeSelector from './selectors/font-size-selector'
import FontWeightSelector from './selectors/font-weight-selector'
import LetterSpacingInput from './inputs/letter-spacing-input'
import LineHeightInput from './inputs/line-height-input'
import { FontSettings, TextStyleCategory } from './type'

const FontSettingsForm = ({
  category,
  settings,
  updateSetting
}: {
  category: TextStyleCategory
  settings: FontSettings
  updateSetting: (property: keyof FontSettings, value: string | number) => void
}) => {
  const handleSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value)
    updateSetting('size', isNaN(value) ? 1 : value)
  }

  const handleLetterSpacingChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = Number(e.target.value)
    updateSetting('letterSpacing', isNaN(value) ? 0 : value)
  }

  const handleLineHeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value)
    updateSetting('lineHeight', isNaN(value) ? 1 : value)
  }

  return (
    <div className='mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5'>
      <FontFamilySelector
        value={settings.family}
        onChange={value => updateSetting('family', value)}
      />
      <FontWeightSelector
        value={settings.weight}
        onChange={value => updateSetting('weight', value)}
      />
      <FontSizeSelector
        value={settings.size}
        onIncrement={() => updateSetting('size', settings.size + 1)}
        onDecrement={() =>
          settings.size > 1 && updateSetting('size', settings.size - 1)
        }
        onChange={handleSizeChange}
      />
      <LetterSpacingInput
        value={settings.letterSpacing}
        onChange={handleLetterSpacingChange}
      />
      <LineHeightInput
        value={settings.lineHeight}
        onChange={handleLineHeightChange}
        min={1}
      />
    </div>
  )
}

export default FontSettingsForm
