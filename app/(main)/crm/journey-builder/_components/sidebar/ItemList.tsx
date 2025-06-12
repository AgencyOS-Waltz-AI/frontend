import { TriggerGroup } from './TriggerGroup'
import { ItemCard } from './ItemCard'
import { TRIGGERS } from '../../_constants/triggerItems'
import { ACTIONS } from '../../_constants/actionItems'
import { RULES } from '../../_constants/ruleItems'

interface ItemListProps {
  activeTab: 'Triggers' | 'Actions' | 'Rules'
}

const ItemList = ({ activeTab }: ItemListProps) => {
  // For Triggers tab
  if (activeTab === 'Triggers') {
    return (
      <div className='flex flex-col p-4'>
        <p className='mb-6 text-sm font-normal text-[#646363]'>
          Journey require a trigger to start. Choose a trigger below, and drag
          it to the canvas.
        </p>

        {TRIGGERS.map(group => (
          <TriggerGroup
            key={group.groupLabel}
            title={group.groupLabel}
            items={group.items}
          />
        ))}
      </div>
    )
  }

  // For Actions tab
  if (activeTab === 'Actions') {
    return (
      <div className='flex flex-col p-4'>
        <ul className='space-y-3'>
          {ACTIONS.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </ul>
      </div>
    )
  }

  // For Rules tab
  if (activeTab === 'Rules') {
    return (
      <div className='flex flex-col p-4'>
        <ul className='space-y-3'>
          {RULES.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </ul>
      </div>
    )
  }

  return null
}

export default ItemList
