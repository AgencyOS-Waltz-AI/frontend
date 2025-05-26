"use client"

import { useState } from "react"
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
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [showConfirmationModal, setShowConfirmationModal] = useState(false)
  const [pendingSettings, setPendingSettings] = useState<AutoChargeSettings | null>(null)

  const [settings, setSettings] = useState<AutoChargeSettings>({
    enabled: false,
    rechargeThreshold: 300,
    rechargedAmount: 300,
    monthlySpendCap: 300,
    allowExceedRechargeAmount: false,
    requiredConfirmation: false,
  })

  const handleToggleAutoRecharge = (enabled: boolean) => {
    if (enabled !== settings.enabled) {
      setPendingSettings({
        ...settings,
        enabled,
      })
      setShowConfirmationModal(true)
    }
  }

  const handleConfirmChange = () => {
    if (pendingSettings) {
      setSettings(pendingSettings)
      setShowConfirmationModal(false)
      setPendingSettings(null)
    }
  }

  const handleCancelChange = () => {
    setShowConfirmationModal(false)
    setPendingSettings(null)
  }

  const handleSaveChanges = () => {
    if (onSave) {
      onSave(settings)
    }
  }

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed)
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <div className="p-4 bg-white flex items-center justify-between cursor-pointer" onClick={toggleCollapse}>
        <h3 className="text-lg font-medium">Credits Auto Recharge</h3>
        {isCollapsed ? <ChevronDown className="h-5 w-5" /> : <ChevronUp className="h-5 w-5" />}
      </div>

      {!isCollapsed && (
        <div className="p-4 border-t space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Enable Auto Recharge</h4>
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
                <Label text="Recharge threshold" className="text-black mb-0" />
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
                <Label text="Recharged amount" className="text-black mb-0" />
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
                <Label text="Monthly spend cap" className="text-black mb-0" />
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
                  variant="plain"
                  value={String(settings.monthlySpendCap)}
                  onChange={value => setSettings({ ...settings, monthlySpendCap: Number(value) })}
                  className="pl-8"
                  disabled={!settings.enabled}
                />
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-md">
            <div>
              <div className="flex items-center justify-between">
                <h4 className="font-medium">Allow charges above Recharge amount to complete actions</h4>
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
              <label htmlFor="required-confirmation" className="font-medium cursor-pointer select-none">Required Confirmation</label>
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
            >
              Save Changes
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
