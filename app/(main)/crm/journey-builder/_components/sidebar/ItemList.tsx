import { TriggerGroup } from './TriggerGroup'
import { ItemCard } from './ItemCard'
import { TRIGGERS } from '../../_constants/triggerItems'
import { ACTIONS } from '../../_constants/actionItems'
import { RULES } from '../../_constants/ruleItems'

interface ItemListProps {
  activeTab: 'Triggers' | 'Actions' | 'Rules'
  search: string
}

const ItemList = ({ activeTab, search }: ItemListProps) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const filterItems = (items: any[]) => {
    if (!search) return items
    const searchLower = search.toLowerCase()
    return items.filter(
      item =>
        item.label.toLowerCase().includes(searchLower) ||
        item.description?.toLowerCase().includes(searchLower)
    )
  }

  // For Triggers tab
  if (activeTab === 'Triggers') {
    const filteredTriggers = TRIGGERS.map(group => ({
      ...group,
      items: filterItems(group.items)
    })).filter(group => group.items.length > 0)

    return (
      <div className='flex flex-col p-4'>
        <p className='mb-6 text-sm font-normal text-[#646363]'>
          Journey require a trigger to start. Choose a trigger below, and drag
          it to the canvas.
        </p>

        {filteredTriggers.map(group => (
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
    const filteredActions = filterItems(ACTIONS)
    return (
      <div className='flex flex-col p-4'>
        <ul className='space-y-3'>
          {filteredActions.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </ul>
      </div>
    )
  }

  // For Rules tab
  if (activeTab === 'Rules') {
    const filteredRules = filterItems(RULES)
    return (
      <div className='flex flex-col p-4'>
        <ul className='space-y-3'>
          {filteredRules.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </ul>
      </div>
    )
  }

  return null
}

export default ItemList
