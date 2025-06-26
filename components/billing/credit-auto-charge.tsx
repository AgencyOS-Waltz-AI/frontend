"use client"

import { useState, useEffect } from "react"
import { Info, DollarSign, ChevronUp, ChevronDown } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import Label from "@/components/ui/Label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import CoinsIcon from "@/components/icons/CoinsIcon"
import { useToast } from "@/hooks/use-toast"
import { getCreditSettings, updateCreditSettings, type CreditSettings } from "@/lib/credits-service"
import Loader from "@/components/ui/loader"
interface CreditsAutoChargeProps {
  onSave?: (settings: AutoChargeSettings) => void
}

export interface AutoChargeSettings {
  enabled: boolean
  rechargeThreshold: number
  rechargedAmount: number
  monthlySpendCap: number
  allowExceedRechargeAmount: boolean
  requiredConfirmation: boolean
}

export function CreditsAutoCharge({ onSave }: CreditsAutoChargeProps) {
  const { toast } = useToast()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [showConfirmationModal, setShowConfirmationModal] = useState(false)
  const [pendingSettings, setPendingSettings] = useState<AutoChargeSettings | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isInitialLoading, setIsInitialLoading] = useState(true)

  const [settings, setSettings] = useState<AutoChargeSettings>({
    enabled: false,
    rechargeThreshold: 20,
    rechargedAmount: 300,
    monthlySpendCap: 300,
    allowExceedRechargeAmount: false,
    requiredConfirmation: false,
  })

  const isSaveButtonDisabled = settings.enabled && !settings.requiredConfirmation

  useEffect(() => {
    const loadInitialSettings = async () => {
      try {
        const data = await getCreditSettings()
        if (data) {
          setSettings({
            enabled: data.autoRechargeEnabled,
            rechargeThreshold: data.rechargeThreshold,
            rechargedAmount: data.rechargeAmount,
            monthlySpendCap: Number(data.monthlySpendCap),
            allowExceedRechargeAmount: data.allowExcessCharges,
            requiredConfirmation: data.emailNotificationsEnabled,
          })
        }
      } catch (error) {
        console.error('Error loading credit settings:', error)
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'There was an error loading your preferences. Please refresh the page.',
          duration: 4000,
        })
      } finally {
        setIsInitialLoading(false)
      }
    }

    loadInitialSettings()
  }, [])

  const handleToggleAutoRecharge = (enabled: boolean) => {
    if (enabled !== settings.enabled) {
      setPendingSettings({
        ...settings,
        enabled,
        allowExceedRechargeAmount: enabled ? settings.allowExceedRechargeAmount : false,
        requiredConfirmation: enabled ? settings.requiredConfirmation : false,
      })
      setShowConfirmationModal(true)
    }
  }

  const handleConfirmChange = () => {
    if (pendingSettings) {
      setSettings(pendingSettings)
      setShowConfirmationModal(false)
      setPendingSettings(null)
      toast({
        variant: 'default',
        title: pendingSettings.enabled ? 'Auto-recharge enabled' : 'Auto-recharge disabled',
        description: pendingSettings.enabled
          ? 'Your credits will be automatically recharged when they fall below the threshold.'
          : 'Your credits will no longer be automatically recharged.',
        duration: 3000,
      })
    }
  }

  const handleCancelChange = () => {
    setShowConfirmationModal(false)
    setPendingSettings(null)
  }

  const handleSaveChanges = async () => {
    try {
      setIsLoading(true)
      const settingsToUpdate: CreditSettings = {
        autoRechargeEnabled: settings.enabled,
        rechargeThreshold: settings.rechargeThreshold,
        rechargeAmount: settings.rechargedAmount,
        monthlySpendCap: settings.monthlySpendCap,
        allowExcessCharges: settings.allowExceedRechargeAmount,
        emailNotificationsEnabled: settings.requiredConfirmation,
      }

      await updateCreditSettings(settingsToUpdate)
      toast({
        variant: 'default',
        title: 'Success',
        description: 'Your auto-recharge preferences have been saved.',
        duration: 3000,
      })
      if (onSave) {
        onSave(settings)
      }
    } catch (error) {
      console.error('Error updating settings:', error)
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'There was an error saving your preferences. Please try again.',
        duration: 4000,
      })
    } finally {
      setIsLoading(false)
    }
  }

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed)
  }

  if (isInitialLoading) {
    return (
      <div className="border rounded-lg overflow-hidden">
        <div className="p-4 bg-white flex items-center justify-between">
          <h3 className="text-base font-medium text-gray-900">Credits Auto Recharge</h3>
        </div>
        <div className="p-8 flex items-center justify-center">
          <Loader size="medium" />
        </div>
      </div>
    )
  }

  return (
    <div className="border border-gray-40 rounded-lg overflow-hidden">
      <div className="p-4 bg-white flex items-center justify-between cursor-pointer" onClick={toggleCollapse}>
        <h3 className="text-base font-medium text-gray-900">Credits Auto Recharge</h3>
        {isCollapsed ? <ChevronDown className="h-5 w-5" /> : <ChevronUp className="h-5 w-5" />}
      </div>

      {!isCollapsed && (
        <div className="p-4 border-t border-gray-40 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-base text-gray-900">Enable Auto Recharge</h4>
              <p className="text-sm text-gray-500">
                Automatically top up credits when your balance drops below a threshold
              </p>
            </div>
            <Switch
              checked={settings.enabled}
              onCheckedChange={handleToggleAutoRecharge}
              className="data-[state=checked]:bg-orange-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-1">
                <Label text="Recharge threshold" className="text-sm text-gray-900 font-medium mb-0" />
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-4 w-4 text-gray-400" />
                    </TooltipTrigger>
                    <TooltipContent>
                      The credit balance level that triggers an automatic top-up when reached
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <CoinsIcon className="h-5 w-5 text-[#FE6434]" />
                </div>
                <Input
                  id="recharge-threshold"
                  name="recharge-threshold"
                  placeholder="Enter threshold"
                  type="number"
                  min={0}
                  variant="plain"
                  value={String(settings.rechargeThreshold)}
                  onChange={value => setSettings({ ...settings, rechargeThreshold: Number(value) })}
                  className="pl-10"
                  disabled={!settings.enabled}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-1">
                <Label text="Recharged amount" className="text-sm text-gray-900 font-medium mb-0" />
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-4 w-4 text-gray-400" />
                    </TooltipTrigger>
                    <TooltipContent>
                      The number of credits added automatically when the balance hits the recharge threshold
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <CoinsIcon className="h-5 w-5 text-[#FE6434]" />
                </div>
                <Input
                  id="recharged-amount"
                  name="recharged-amount"
                  placeholder="Enter amount"
                  type="number"
                  min={0}
                  variant="plain"
                  value={String(settings.rechargedAmount)}
                  onChange={value => setSettings({ ...settings, rechargedAmount: Number(value) })}
                  className="pl-10"
                  disabled={!settings.enabled}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-1">
                <Label text="Monthly spend cap" className="text-sm text-gray-900 font-medium mb-0" />
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-4 w-4 text-gray-400" />
                    </TooltipTrigger>
                    <TooltipContent>
                      The maximum total amount you allow to be spent on recharges within a single month
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <span className="text-gray-500">$</span>
                </div>
                <Input
                  id="monthly-spend-cap"
                  name="monthly-spend-cap"
                  placeholder="Enter cap"
                  type="number"
                  min={0}
                  variant="plain"
                  value={String(settings.monthlySpendCap)}
                  onChange={value => setSettings({ ...settings, monthlySpendCap: Number(value) })}
                  className="pl-8"
                  disabled={!settings.enabled}
                />
              </div>
            </div>
          </div>

          <div className="bg-gray-20 p-4 rounded-lg">
            <div>
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-base text-gray-900">Allow charges above Recharge amount to complete actions</h4>
                <Switch
                  checked={settings.allowExceedRechargeAmount}
                  onCheckedChange={(checked) => setSettings({ ...settings, allowExceedRechargeAmount: checked })}
                  disabled={!settings.enabled}
                  className="data-[state=checked]:bg-orange-500 ml-4"
                />  
              </div>
              <p className="text-sm text-gray-500 mt-1">
                If checked we can exceed the &quot;Recharge Amount&quot; (but not the Monthly Cap) for a single, scheduled action.
                If unchecked, actions that cost more than recharge amount will be paused.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <input
              id="required-confirmation"
              type="checkbox"
              checked={settings.requiredConfirmation}
              onChange={e => setSettings({ ...settings, requiredConfirmation: e.target.checked })}
              disabled={!settings.enabled}
              className="mt-1.5 h-5 w-5 border rounded text-orange-500 focus:ring-orange-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
            <div>
              <label htmlFor="required-confirmation" className="font-medium cursor-pointer select-none text-base text-gray-900">Required Confirmation</label>
              <p className="text-sm text-gray-500 mt-1">
                By enabling these options, you authorize Waltz AI to charge your saved payment method based on your
                selected preferences. You can change or disable this any time.
              </p>
            </div>
          </div>

          <div className="flex justify-end">
            <Button
              onClick={handleSaveChanges}
              className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-5"
              disabled={isLoading || isSaveButtonDisabled}
            >
              {isLoading ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </div>
      )}

      <Dialog open={showConfirmationModal} onOpenChange={setShowConfirmationModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Auto Recharge Settings</DialogTitle>
            <DialogDescription>
              {pendingSettings?.enabled
                ? "You are about to enable automatic recharging of your credits. This will allow us to charge your payment method when your balance falls below the threshold."
                : "You are about to disable automatic recharging of your credits. Your account will no longer be automatically topped up when your balance is low."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex flex-col sm:flex-row sm:justify-end gap-2">
            <Button variant="secondary" onClick={handleCancelChange}>
              Cancel
            </Button>
            <Button onClick={handleConfirmChange} className="bg-orange-500 hover:bg-orange-600 text-white">
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

        
    </div>
  )
} 
