import ActionButtons from './buttons/action-buttons'
import EditButton from './buttons/edit-button'
import FontSettingsForm from './font-settings-form'
import { FontSettings, TextStyleCategory } from './type'

const TextStyleSection = ({
  category,
  title,
  fontSettings,
  editingCategory,
  titleStyleClass,
  onEdit,
  onCancel,
  onSave,
  updateFontSetting,
  loading
}: {
  category: TextStyleCategory
  title: string
  titleStyleClass: string
  fontSettings: FontSettings
  editingCategory: TextStyleCategory | null
  onEdit: () => void
  onCancel: () => void
  onSave: () => void
  updateFontSetting: (
    property: keyof FontSettings,
    value: string | number
  ) => void
  loading: boolean
}) => {
  const isEditing = editingCategory === category

  return (
    <div className='border-t border-gray-100 pt-6'>
      <div className='flex flex-row items-center justify-between'>
        <h3
          className={titleStyleClass}
        >
          {title}
        </h3>
        {isEditing ? (
          <ActionButtons onCancel={onCancel} onSave={onSave} loading={loading} />
        ) : (
          <EditButton onClick={onEdit} />
        )}
      </div>
      {isEditing && (
        <FontSettingsForm
          category={category}
          settings={fontSettings}
          updateSetting={updateFontSetting}
        />
      )}
    </div>
  )
}

export default TextStyleSection
