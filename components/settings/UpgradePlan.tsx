'use client'

import { CheckIcon } from 'lucide-react'
import Button from '../ui/Button'
import ToggleSwitch from '../ui/ToggleSwitch'
import { useSettings } from '@/context/settings-context/SettingsContext'
import { useMemo, useState } from 'react'
import ModalContactUs from './modals/ModalContactUs'
import { Plan } from '@/context/settings-context/types'
import { useSettingsActions } from '@/context/settings-context/actions'

interface IUpgradePlanProps {
  handleOpenUpdatePlanPage: (selectedPlan: Plan) => void
}

const featureLabels: { [key: string]: string } = {
  crmLeads: 'CRM Leads',
  abTesting: 'A/B Testing',
  analytics: 'Analytics',
  landingPages: 'Landing Pages',
  analyticsAiBot: 'Analytics AI Bot',
  campaignManagement: 'Campaign Management',
  predictiveModelling: 'Predictive Modelling',
  dynamicTrafficRouting: 'Dynamic Traffic Routing'
}

const UpgradePlan = ({ handleOpenUpdatePlanPage }: IUpgradePlanProps) => {
  const { settingsState } = useSettings()
  const { plans, isMonthlyPayment } = settingsState
  const { selectAnnualPayment, selectMonthlyPayment } = useSettingsActions()

  const [isContactUsFormVisible, setContactUsFormVisible] =
    useState<boolean>(false)
  const [selectedCustomPlanName, setSelectedCustomPlanName] =
    useState<string>('')

  const selfPlans = useMemo(() => {
    return plans.data
      .filter(plan =>
        isMonthlyPayment
          ? (plan.monthlyCost ?? 0) > 0
          : (plan.annualCost ?? 0) > 0
      )
      .filter(plan =>
        isMonthlyPayment
          ? plan.name.toLowerCase().includes('monthly')
          : plan.name.toLowerCase().includes('yearly')
      )
      .filter(plan => !plan.name.toLowerCase().includes('growth'))
      .sort((a, b) =>
        isMonthlyPayment
          ? (a.monthlyCost ?? 0) - (b.monthlyCost ?? 0)
          : (a.annualCost ?? 0) - (b.annualCost ?? 0)
      )
  }, [isMonthlyPayment, plans])


  const handleChangePaymentFrequency = () => {
    if (isMonthlyPayment) {
      selectAnnualPayment()
    } else {
      selectMonthlyPayment()
    }
  }

  const handleCloseContactUsModal = () => {
    setContactUsFormVisible(false)
    setSelectedCustomPlanName('')
  }

  return (
    <div>
      <h1 className='font-figtree mb-4 text-4xl font-semibold'>
        Our Pricing Plans
      </h1>
      <div className='mb-6 flex items-center justify-between'>
        <h3 className='text-base text-gray-700'>
          Explore the right plan tailored to match your specific requirements
          and ambitions.
        </h3>
        <ToggleSwitch
          firstOption='Monthly'
          secondOption='Yearly'
          onChange={handleChangePaymentFrequency}
          value={isMonthlyPayment}
        />
      </div>
      <div className='flex flex-wrap items-stretch gap-6'>
        {selfPlans.map(plan => (
          <div
            key={plan.name}
            className='w-full max-w-[370px] rounded-lg bg-ui-solitude p-6'
          >
            <h5 className='mb-3 text-2xl font-bold'>
              {plan.name.replace(/(yearly|monthly)/gi, '').trim()}
            </h5>
            <p className='text-[15px] leading-[24px] text-gray-700'>
              {plan.description}
            </p>
            <div className='my-4 flex items-end gap-1'>
              <h3 className='text-4xl font-semibold'>
                {(isMonthlyPayment &&
                  plan.monthlyCost &&
                  plan.monthlyCost > 0) ||
                (!isMonthlyPayment && !!plan.annualCost && plan.annualCost > 0)
                  ? `$${isMonthlyPayment ? plan.monthlyCost : plan.annualCost}`
                  : 'Contact Us'}
              </h3>
              {((isMonthlyPayment &&
                !!plan.monthlyCost &&
                plan.monthlyCost > 0) ||
                (!isMonthlyPayment &&
                  !!plan.annualCost &&
                  plan.annualCost > 0)) && (
                <p className='text-sm'>
                  {isMonthlyPayment ? '/month' : '/year'}
                </p>
              )}
            </div>
            <Button
              onClick={() => handleOpenUpdatePlanPage(plan)}
              variant='plainBlue'
              size='plain'
              className='mb-6 w-full'
            >
              Update
            </Button>
            <div>
              <p className='mb-4 text-xl font-bold'>Features</p>
              <ul className='flex flex-col gap-2'>
                {plan.features &&
                  typeof plan.features === 'object' &&
                  Object.entries(plan.features).map(
                    ([featureKey, featureValue]) => {
                      const isIncluded = featureValue !== false
                      const label = featureLabels[featureKey] || featureKey
                      const displayValue =
                        typeof featureValue === 'number' ||
                        (typeof featureValue === 'string' &&
                          featureValue !== 'Included')
                          ? featureValue
                          : ''

                      return (
                        <li
                          key={featureKey}
                          className={`flex items-center gap-2 text-sm text-neutral-800 ${isIncluded ? '' : 'line-through'}`}
                        >
                          <div className='w-5'>
                            <CheckIcon size={20} />
                          </div>
                          {label} {displayValue && `: ${displayValue}`}
                        </li>
                      )
                    }
                  )}
              </ul>
            </div>
          </div>
        ))}
      </div>
      {isContactUsFormVisible && (
        <ModalContactUs
          planName={selectedCustomPlanName}
          onClose={handleCloseContactUsModal}
        />
      )}
    </div>
  )
}

export default UpgradePlan
