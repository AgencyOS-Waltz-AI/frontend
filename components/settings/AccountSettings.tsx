'use client'

import { useState, useRef, useEffect } from 'react'
import Button from '../ui/Button'
import Image from 'next/image'
import ModalChangePassword from './modals/ModalChangePassword'
import FormWrapper from './FormWrapper'
import ModalChangeEmail from './modals/ModalChangeEmail'
import {
  useAccountSettingsForm,
  useCompanySettingsForm
} from '@/hooks/forms/useAccountSettingsForm'
import FormInput from '../ui/Forms/FormInput'
import { cn } from '@/lib/classMerge'
import { formatDate } from '@/utils/formatDate'
import {
  linkUserProvider,
  unlinkUserProvider,
  updateCompanyProfileInfo,
  updateUserPersonalInfo
} from '@/lib/queries'
import { uploadAvatar } from '@/lib/avatarUpload'
import { useSettings } from '@/context/settings-context/SettingsContext'
import FormSelect from '../ui/Forms/FormSelect'
import { employeesOptions, industriesOptions } from '@/utils/constants'
import { Control, FieldValues } from 'react-hook-form'
import { LoginProviders, prettyLoginProviders } from '@/types/projectTypes'
import { useToast } from '@/hooks/use-toast'

const AccountSettingsForm: React.FC = () => {
  const { settingsState, settingsDispatch } = useSettings()
  const { userProviders } = settingsState

  const [isEditingNames, setIsEditingNames] = useState<boolean>(false)
  const [isEditingEmail, setIsEditingEmail] = useState<boolean>(false)
  const [isEditingPassword, setIsEditingPassword] = useState<boolean>(false)
  const [isEditingCompanyProfile, setIsEditingCompanyProfile] =
    useState<boolean>(false)

  const [avatarPreview, setAvatarPreview] = useState<string>(
    `${settingsState.user.data.avatarUrl || '/images/defaultAvatar.png'}?t=${Date.now()}`
  )

  const { toast } = useToast()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const {
    register: userRegister,
    errors: userErrors,
    setValue: userSetValue,
    onSubmit: userOnSubmit
  } = useAccountSettingsForm({
    firstName: settingsState.user.data.firstName || '',
    lastName: settingsState.user.data.lastName || ''
  })

  const {
    register: companyRegister,
    errors: companyErrors,
    control: companyControl,
    onSubmit: companyOnSubmit
  } = useCompanySettingsForm({
    companyName: settingsState.user.data.companyName || '',
    industry: settingsState.user.data.industry || '',
    employees: settingsState.user.data.numOfEmployees || ''
  })

  const handleUserSubmit = userOnSubmit(async data => {
    settingsDispatch({ type: 'UPDATE_NAMES_START' })

    let avatarUrl = null
    if (data.avatar) {
      const uploadedUrl = await uploadAvatar(
        settingsState.user.data.userId,
        data.avatar
      )
      if (uploadedUrl) {
        avatarUrl = uploadedUrl
      }
    }

    const response = await updateUserPersonalInfo(
      data.firstName,
      data.lastName,
      avatarUrl
    )

    if (response.success) {
      settingsDispatch({
        type: 'UPDATE_NAMES_SUCCESS',
        payload: {
          firstName: data.firstName,
          lastName: data.lastName,
          avatarUrl
        }
      })
      setIsEditingNames(false)
      setAvatarPreview(
        `${avatarUrl !== null ? avatarUrl : settingsState.user.data.avatarUrl || '/images/defaultAvatar.png'}?t=${Date.now()}`
      )
    } else {
      settingsDispatch({ type: 'UPDATE_NAMES_ERROR', error: response.error })
      toast({
        variant: 'destructive',
        description: response.error || 'Something went wrong',
        duration: 5000
      })
    }
  })

  const handleCompanyProfileSubmit = companyOnSubmit(async data => {
    settingsDispatch({ type: 'UPDATE_COMPANY_PROFILE_START' })

    const response = await updateCompanyProfileInfo(
      data.companyName,
      data.industry,
      data.employees
    )

    if (response.success) {
      settingsDispatch({
        type: 'UPDATE_COMPANY_PROFILE_SUCCESS',
        payload: {
          companyName: data.companyName,
          industry: data.industry,
          employees: data.employees
        }
      })
      setIsEditingCompanyProfile(false)
    } else {
      settingsDispatch({
        type: 'UPDATE_COMPANY_PROFILE_ERROR',
        error: response.error
      })
      toast({
        variant: 'destructive',
        description: response.error || 'Something went wrong',
        duration: 5000
      })
    }
  })

  const handleEditNames = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isEditingNames) {
      await handleUserSubmit()
    } else {
      setIsEditingNames(true)
    }
  }

  const handleEditCompanyProfile = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault()
    if (isEditingCompanyProfile) {
      await handleCompanyProfileSubmit()
    } else {
      setIsEditingCompanyProfile(true)
    }
  }

  const handleEditEmail = () => {
    setIsEditingEmail(!isEditingEmail)
  }

  const handleEditPassword = () => {
    setIsEditingPassword(!isEditingPassword)
  }

  const handleChangeAvatar = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    userSetValue('avatar', file)
    const previewUrl = URL.createObjectURL(file)
    setAvatarPreview(previewUrl)
  }
  const handleConnect = async (provider: LoginProviders) => {
    settingsDispatch({ type: 'TOGGLE_USER_PROVIDER_START', payload: provider })

    const { data, error } = await linkUserProvider(provider)

    if (data && data.url) {
      window.location.href = data.url
    }

    if (error || !data.url) {
      console.error(`Connect error for ${provider}:`, error)
      settingsDispatch({
        type: 'TOGGLE_USER_PROVIDER_ERROR',
        error: `Connect error for ${provider}: ${error}`
      })
      toast({
        variant: 'destructive',
        description: `Connect error for ${provider}: ${error}`,
        duration: 5000
      })
    }
  }

  const handleDisconnect = async (provider: LoginProviders) => {
    if (userProviders.data.length === 1) {
      toast({
        variant: 'destructive',
        description: `You can't disconnect ${prettyLoginProviders[provider]} because you have no other connected accounts.`,
        duration: 5000
      })
      return
    }

    settingsDispatch({ type: 'TOGGLE_USER_PROVIDER_START', payload: provider })

    const identity = userProviders.data.find(
      identity => identity.provider === provider
    )

    if (!identity) {
      settingsDispatch({
        type: 'TOGGLE_USER_PROVIDER_ERROR',
        error: `There's no attached identity for ${prettyLoginProviders[provider]}`
      })
      toast({
        variant: 'destructive',
        description: `There's no attached identity for ${prettyLoginProviders[provider]}`,
        duration: 5000
      })
      return
    }

    const { unlinkError } = await unlinkUserProvider(identity)
    if (unlinkError) {
      console.error(
        `Disconnect error for ${prettyLoginProviders[provider]}:`,
        unlinkError.message
      )
      settingsDispatch({
        type: 'TOGGLE_USER_PROVIDER_ERROR',
        error: `Disconnect error for ${prettyLoginProviders[provider]}: ${unlinkError.message}`
      })
      toast({
        variant: 'destructive',
        description: `Disconnect error for ${prettyLoginProviders[provider]}: ${unlinkError.message}`,
        duration: 5000
      })
    } else {
      settingsDispatch({
        type: 'TOGGLE_USER_PROVIDER_SUCCESS',
        payload: userProviders.data.filter(
          identity => identity.provider !== provider
        )
      })
      toast({
        variant: 'default',
        description: `${prettyLoginProviders[provider]} successfully disconnected.`,
        duration: 5000
      })
    }
  }

  const isGoogleConnected = userProviders.data?.some(
    identity => identity.provider === LoginProviders.GOOGLE
  )

  const isFacebookConnected = userProviders.data?.some(
    identity => identity.provider === LoginProviders.FACEBOOK
  )

  const isLinkedinConnected = userProviders.data?.some(
    identity => identity.provider === LoginProviders.LINKEDIN
  )

  const providerIsFetching = userProviders.toggleUserProvider.isFetching
  const selectedAuthProvider = userProviders.toggleUserProvider.selectedProvider

  const googleProviderIsLoading =
    providerIsFetching && selectedAuthProvider === LoginProviders.GOOGLE
  const facebookProviderIsLoading =
    providerIsFetching && selectedAuthProvider === LoginProviders.FACEBOOK
  const linkedinProviderIsLoading =
    providerIsFetching && selectedAuthProvider === LoginProviders.LINKEDIN

  const googleIsTheOnlyAccount =
    isGoogleConnected && userProviders.data.length === 1
  const facebookIsTheOnlyAccount =
    isFacebookConnected && userProviders.data.length === 1
  const linkedinIsTheOnlyAccount =
    isLinkedinConnected && userProviders.data.length === 1

  useEffect(() => {
    return () => {
      if (avatarPreview !== '/images/defaultAvatar.png') {
        URL.revokeObjectURL(avatarPreview)
      }
    }
  }, [avatarPreview])

  return (
    <div className='flex flex-col gap-6'>
      <FormWrapper title='General Information'>
        <form onSubmit={handleEditNames}>
          <div className='flex flex-wrap items-center justify-between gap-4'>
            <div className='flex items-center gap-4'>
              <div
                className={cn(
                  'relative max-h-20 min-h-20 w-full min-w-20 max-w-20',
                  isEditingNames && 'cursor-pointer'
                )}
              >
                <Image
                  src={avatarPreview}
                  alt='avatar'
                  fill
                  className='rounded-full object-cover'
                  unoptimized
                />
                {isEditingNames && (
                  <>
                    <input
                      type='file'
                      ref={fileInputRef}
                      className='hidden'
                      accept='image/jpeg,image/png,image/gif,image/webp'
                      onChange={handleFileChange}
                    />
                    <div
                      onClick={handleChangeAvatar}
                      className='absolute left-0 top-0 flex h-full w-full items-center justify-center gap-1 rounded-full bg-black/70 transition-opacity hover:opacity-90'
                    >
                      <Image
                        src='/images/editIcon.svg'
                        alt='Edit'
                        height={20}
                        width={20}
                      />
                      <p className='text-sm font-medium text-white'>Edit</p>
                    </div>
                  </>
                )}
              </div>
              <div className='flex flex-col gap-2'>
                <p className='font-figtree font-semibold'>
                  {settingsState.user.data.firstName || '-'}{' '}
                  {settingsState.user.data.lastName || '-'}
                </p>
                <div className='flex items-start gap-1 text-sm font-medium'>
                  <p className='font-sm text-neutral-500'>Plan:</p>
                  <p className='text-neutral-900'>
                    {settingsState.userPlan.data.plan}
                  </p>
                </div>
                <div className='flex items-start gap-1 text-sm font-medium'>
                  <p className='font-sm text-neutral-500'>Created:</p>
                  <p className='text-neutral-900'>
                    {formatDate(settingsState.user.data.createdAt)}
                  </p>
                </div>
              </div>
            </div>
            <div className='flex flex-row items-center gap-4'>
              <FormInput
                placeholder='John'
                label='First name'
                type='text'
                {...userRegister('firstName')}
                id='settings-firstName-input_disabled'
                variant='plain'
                className='w-[350px]'
                disabled={
                  settingsState.user.updateNames.isFetching || !isEditingNames
                }
                labelClassName='font-normal text-grey-900 mb-1'
                error={userErrors.firstName?.message}
                errorWrapperClassName='absolute -bottom-5'
              />
              <FormInput
                placeholder='Doe'
                label='Last name'
                type='text'
                {...userRegister('lastName')}
                id='settings-lastName-input_disabled'
                variant='plain'
                className='w-[350px]'
                disabled={
                  settingsState.user.updateNames.isFetching || !isEditingNames
                }
                labelClassName='font-normal text-grey-900 mb-1'
                error={userErrors.lastName?.message}
                errorWrapperClassName='absolute -bottom-5'
              />
            </div>
          </div>
          <div className='mt-8 flex items-center justify-end'>
            <Button
              variant={isEditingNames ? 'plainBlue' : 'plain'}
              size='plain'
              type='submit'
              className='w-full max-w-[120px]'
              disabled={settingsState.user.updateNames.isFetching}
            >
              {isEditingNames
                ? settingsState.user.updateNames.isFetching
                  ? 'Saving...'
                  : 'Save'
                : 'Edit'}
            </Button>
          </div>
        </form>
      </FormWrapper>

      <FormWrapper title='Security Info'>
        <div className='flex flex-col gap-4'>
          <div className='flex items-center justify-between'>
            <FormInput
              placeholder={
                settingsState.user.data.email || 'yourmail@gmail.com'
              }
              label='Email'
              type='text'
              id='settings-email-input'
              variant='plain'
              className='w-[525px]'
              labelClassName='font-normal text-grey-900 mb-1'
              isDummy={true}
            />
            <Button
              variant='plain'
              size='plain'
              onClick={handleEditEmail}
              className='w-full max-w-[120px]'
            >
              Edit
            </Button>
          </div>
          <div className='flex flex-wrap items-center justify-between'>
            <FormInput
              placeholder='**********'
              label='Password'
              type='password'
              id='settings-password-input'
              variant='plain'
              className='w-[525px]'
              labelClassName='font-normal text-grey-900 mb-1'
              isDummy={true}
            />
            <Button
              variant='plain'
              size='plain'
              onClick={handleEditPassword}
              className='w-full max-w-[120px]'
            >
              Edit
            </Button>
          </div>
        </div>
      </FormWrapper>

      <FormWrapper title="Company's profile">
        <form
          onSubmit={handleEditCompanyProfile}
          className='flex flex-col gap-4'
        >
          <div className='flex flex-wrap items-center justify-between gap-2'>
            <FormInput
              placeholder='Waltz'
              label='Company'
              type='text'
              {...companyRegister('companyName')}
              id='settings-companyName-input'
              variant='plain'
              className='min-w-[350px] max-w-[350px] flex-1'
              disabled={
                settingsState.user.updateCompanyProfile.isFetching ||
                !isEditingCompanyProfile
              }
              labelClassName='font-normal text-grey-900 mb-1'
              error={companyErrors.companyName?.message}
              errorWrapperClassName='absolute -bottom-5'
            />
            <FormSelect
              id='settings-industry-select'
              label='Industry'
              options={industriesOptions}
              control={companyControl as unknown as Control<FieldValues>}
              wrapperClassName='flex-1 max-w-[350px] min-w-[350px]'
              dropdownClassName='max-h-[200px] overflow-y-auto'
              selectionStyle='radio'
              labelClassName='font-normal text-gray-900 mb-1'
              className='rounded-lg border border-gray-200 bg-transparent px-4 py-3 text-sm font-medium outline-none focus:border-ui-black'
              placeholder='Marketing'
              errorWrapperClassName='absolute -bottom-5'
              {...companyRegister('industry')}
              error={companyErrors.industry?.message}
              disabled={
                settingsState.user.updateCompanyProfile.isFetching ||
                !isEditingCompanyProfile
              }
            />
            <FormSelect
              id='settings-numOfEmployees-select'
              label='Industry'
              options={employeesOptions}
              control={companyControl as unknown as Control<FieldValues>}
              wrapperClassName='flex-1 max-w-[350px] min-w-[350px]'
              dropdownClassName='max-h-[200px] overflow-y-auto'
              selectionStyle='radio'
              labelClassName='font-normal text-gray-900 mb-1'
              className='rounded-lg border border-gray-200 bg-transparent px-4 py-3 text-sm font-medium outline-none focus:border-ui-black'
              placeholder='Number of employees'
              errorWrapperClassName='absolute -bottom-5'
              {...companyRegister('employees')}
              error={companyErrors.employees?.message}
              disabled={
                settingsState.user.updateCompanyProfile.isFetching ||
                !isEditingCompanyProfile
              }
            />
          </div>
          <div className='mt-8 flex items-center justify-end'>
            <Button
              variant={isEditingCompanyProfile ? 'plainBlue' : 'plain'}
              size='plain'
              type='submit'
              className='w-full max-w-[120px]'
              disabled={settingsState.user.updateCompanyProfile.isFetching}
            >
              {isEditingCompanyProfile
                ? settingsState.user.updateCompanyProfile.isFetching
                  ? 'Saving...'
                  : 'Save'
                : 'Edit'}
            </Button>
          </div>
        </form>
      </FormWrapper>

      <FormWrapper title='Connection Page (integrations)'>
        <div className='flex justify-between gap-4'>
          <div className='flex w-full max-w-[350px] flex-col items-center rounded-2xl border border-gray-200 p-4'>
            <div className='justfy-center mb-4 flex items-center gap-2'>
              <Image
                src={'/images/googleSmall.svg'}
                alt='Google'
                width={24}
                height={24}
                className='text-slate-600'
              />
              <div className='font-figtree text-lg font-semibold'>Google</div>
            </div>
            <Button
              variant={isGoogleConnected ? 'plain' : 'plainBlue'}
              className={`w-full !py-2 ${googleProviderIsLoading ? 'max-w-[170px]' : 'max-w-[130px]'}`}
              size='plain'
              type='submit'
              onClick={() =>
                isGoogleConnected
                  ? handleDisconnect(LoginProviders.GOOGLE)
                  : handleConnect(LoginProviders.GOOGLE)
              }
              disabled={providerIsFetching || googleIsTheOnlyAccount}
            >
              {isGoogleConnected
                ? googleProviderIsLoading
                  ? 'Disconnecting...'
                  : 'Disconnect'
                : googleProviderIsLoading
                  ? 'Connecting...'
                  : 'Connect'}
            </Button>
          </div>
          <div className='flex w-full max-w-[350px] flex-col items-center rounded-2xl border border-gray-200 p-4'>
            <div className='justfy-center mb-4 flex items-center gap-2'>
              <Image
                src={'/images/facebook.svg'}
                alt='Facebook'
                width={24}
                height={24}
                className='text-slate-600'
              />
              <div className='font-figtree text-lg font-semibold'>Facebook</div>
            </div>
            <Button
              variant={isFacebookConnected ? 'plain' : 'plainBlue'}
              className={`w-full !py-2 ${facebookProviderIsLoading ? 'max-w-[170px]' : 'max-w-[130px]'}`}
              size='plain'
              type='submit'
              onClick={() =>
                isFacebookConnected
                  ? handleDisconnect(LoginProviders.FACEBOOK)
                  : handleConnect(LoginProviders.FACEBOOK)
              }
              disabled={providerIsFetching || facebookIsTheOnlyAccount}
            >
              {isFacebookConnected
                ? facebookProviderIsLoading
                  ? 'Disconnecting...'
                  : 'Disconnect'
                : facebookProviderIsLoading
                  ? 'Connecting...'
                  : 'Connect'}
            </Button>
          </div>
          <div className='flex w-full max-w-[350px] flex-col items-center rounded-2xl border border-gray-200 p-4'>
            <div className='justfy-center mb-4 flex items-center gap-2'>
              <Image
                src={'/images/linkedin.svg'}
                alt='LinkedIn'
                width={24}
                height={24}
                className='text-slate-600'
              />
              <div className='font-figtree text-lg font-semibold'>LinkedIn</div>
            </div>
            <Button
              variant={isLinkedinConnected ? 'plain' : 'plainBlue'}
              className={`w-full !py-2 ${linkedinProviderIsLoading ? 'max-w-[170px]' : 'max-w-[130px]'}`}
              size='plain'
              type='submit'
              onClick={() =>
                isLinkedinConnected
                  ? handleDisconnect(LoginProviders.LINKEDIN)
                  : handleConnect(LoginProviders.LINKEDIN)
              }
              disabled={providerIsFetching || linkedinIsTheOnlyAccount}
            >
              {isLinkedinConnected
                ? linkedinProviderIsLoading
                  ? 'Disconnecting...'
                  : 'Disconnect'
                : linkedinProviderIsLoading
                  ? 'Connecting...'
                  : 'Connect'}
            </Button>
          </div>
        </div>
      </FormWrapper>

      {isEditingPassword && (
        <ModalChangePassword onClose={() => setIsEditingPassword(false)} />
      )}
      {isEditingEmail && (
        <ModalChangeEmail onClose={() => setIsEditingEmail(false)} />
      )}
    </div>
  )
}

export default AccountSettingsForm
