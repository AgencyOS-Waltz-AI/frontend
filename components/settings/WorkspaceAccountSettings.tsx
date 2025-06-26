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
import { useSettings } from '@/context/settings-context/SettingsContext'
import FormSelect from '../ui/Forms/FormSelect'
import { employeesOptions, industriesOptions } from '@/utils/constants'
import { Control, FieldValues } from 'react-hook-form'
import { LoginProviders, prettyLoginProviders } from '@/types/projectTypes'
import { useToast } from '@/hooks/use-toast'
import { useSettingsActions } from '@/context/settings-context/actions'
import ModalDeleteAccount from './modals/ModalDeleteAccount'
import { useRouter } from 'next/navigation'
import { getUserFromLocalStorage } from '@/utils/storage'

const AccountSettingsForm: React.FC = () => {
  const { settingsState } = useSettings()
  const { userProviders } = settingsState

  const [isEditingNames, setIsEditingNames] = useState<boolean>(false)
  const [isEditingEmail, setIsEditingEmail] = useState<boolean>(false)
  const [isEditingPassword, setIsEditingPassword] = useState<boolean>(false)
  const [isEditingCompanyProfile, setIsEditingCompanyProfile] =
    useState<boolean>(false)
  const [isDeletingAccount, setIsDeletingAccount] = useState<boolean>(false)

  const {
    connectUserProvider,
    disconnectUserProvider,
    updateCompanyProfile,
    updateUserProfile
  } = useSettingsActions()

  const [avatarPreview, setAvatarPreview] = useState<string>(
    `${settingsState.user.data.avatarUrl || '/images/defaultAvatar.png'}?t=${Date.now()}`
  )

  const { toast } = useToast()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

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
    const avatarFile = data.avatar ? data.avatar : null

    const result = await updateUserProfile(settingsState.user.data.userId, {
      firstName: data.firstName,
      lastName: data.lastName,
      avatar: avatarFile
    })

    if (result.success) {
      setIsEditingNames(false)
      const finalAvatarUrl = result.avatarUrl || '/images/defaultAvatar.png'
      setAvatarPreview(`${finalAvatarUrl}?t=${Date.now()}`)
      router.refresh()
    } else {
      toast({
        variant: 'destructive',
        description: result.error || 'Something went wrong',
        duration: 5000
      })
    }
  })

  const handleCompanyProfileSubmit = companyOnSubmit(async data => {
    const result = await updateCompanyProfile(data)
    if (result.success) {
      const currentUser = getUserFromLocalStorage()
      const newUser = {
        ...currentUser,
        userInfo: {
          ...currentUser?.userInfo,
          user: {
            ...currentUser?.userInfo.user,
            companyName: data.companyName,
            industry: data.industry,
            numOfEmployees: data.employees
          }
        }
      }

      localStorage.setItem('user', JSON.stringify(newUser))
      setIsEditingCompanyProfile(false)
    } else {
      toast({
        variant: 'destructive',
        description: result.error || 'Something went wrong',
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
    const result = await connectUserProvider(provider)
    if (!result?.data?.url) {
      console.error('No response from connectUserProvider')
      toast({
        variant: 'destructive',
        description: `Connect error for ${provider}`,
        duration: 5000
      })
      return
    }

    const { data } = result

    if (data && data?.url) {
      window.location.href = data.url
    } else {
      console.error(`Connect error for ${provider}`)
      toast({
        variant: 'destructive',
        description: `Connect error for ${provider}`,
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

    const result = await disconnectUserProvider(provider, userProviders.data)
    if (!result.success) {
      console.error(
        `Disconnect error for ${prettyLoginProviders[provider]}:`,
        result.error
      )
      toast({
        variant: 'destructive',
        description: `Disconnect error for ${prettyLoginProviders[provider]}: ${result.error}`,
        duration: 5000
      })
    } else {
      toast({
        variant: 'default',
        description: `${prettyLoginProviders[provider]} successfully disconnected.`,
        duration: 5000
      })
    }
  }
  const handleDeleteAccount = () => {
    setIsDeletingAccount(!isDeletingAccount)
  }

  const isGoogleConnected = userProviders.data?.some(
    identity => identity.provider === LoginProviders.GOOGLE
  )

  // const isFacebookConnected = userProviders.data?.some(
  //   identity => identity.provider === LoginProviders.FACEBOOK
  // )

  // const isLinkedinConnected = userProviders.data?.some(
  //   identity => identity.provider === LoginProviders.LINKEDIN
  // )

  const providerIsFetching = userProviders.toggleUserProvider.isFetching
  const selectedAuthProvider = userProviders.toggleUserProvider.selectedProvider

  const googleProviderIsLoading =
    providerIsFetching && selectedAuthProvider === LoginProviders.GOOGLE
  // const facebookProviderIsLoading =
  //   providerIsFetching && selectedAuthProvider === LoginProviders.FACEBOOK
  // const linkedinProviderIsLoading =
  //   providerIsFetching && selectedAuthProvider === LoginProviders.LINKEDIN

  const googleIsTheOnlyAccount =
    isGoogleConnected && userProviders.data.length === 1
  // const facebookIsTheOnlyAccount =
  //   isFacebookConnected && userProviders.data.length === 1
  // const linkedinIsTheOnlyAccount =
  //   isLinkedinConnected && userProviders.data.length === 1

  useEffect(() => {
    return () => {
      if (avatarPreview !== '/images/defaultAvatar.png') {
        URL.revokeObjectURL(avatarPreview)
      }
    }
  }, [avatarPreview])

  return (
    <div className='flex flex-col gap-6'>
      {/* <FormWrapper title='General Information'>
        <form onSubmit={handleEditNames}>
          <div className='flex flex-wrap items-center gap-4'>
            <div className='flex basis-full items-center gap-4 md:basis-[50%] lg:basis-[27%]'>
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
                <p className='font-figtree text-regular font-semibold'>
                  {settingsState.user.data.firstName || '-'}{' '}
                  {settingsState.user.data.lastName || '-'}
                </p>
                <div className='font-regular flex items-start gap-1 text-sm'>
                  <p className='font-sm text-gray-300'>Plan:</p>
                  <p className='text-gray-900'>
                    {settingsState.userPlan.data.price == 9.99
                      ? 'Business Trial'
                      : settingsState.userPlan.data.plan || '-'}
                  </p>
                </div>
                <div className='font-regular flex items-start gap-1 text-sm'>
                  <p className='font-sm text-gray-300'>Created:</p>
                  <p className='text-gray-900'>
                    {settingsState?.user?.data?.createdAt
                      ? formatDate(new Date(settingsState.user.data.createdAt))
                      : '-'}
                  </p>
                </div>
              </div>
            </div>
            <div className='flex basis-full flex-row flex-wrap items-center gap-4 md:basis-[45%] lg:basis-[50%]'>
              <FormInput
                placeholder='John'
                label='First name'
                type='text'
                {...userRegister('firstName')}
                id='settings-firstName-input_disabled'
                variant='plain'
                wrapperClassName='basis-full sm:basis-[47%]'
                disabled={
                  settingsState.user.updateNames.isFetching || !isEditingNames
                }
                labelClassName='font-normal text-grey-900 mb-1'
                error={userErrors.firstName?.message}
                errorWrapperClassName='absolute top-15'
              />
              <FormInput
                placeholder='Doe'
                label='Last name'
                type='text'
                {...userRegister('lastName')}
                id='settings-lastName-input_disabled'
                variant='plain'
                wrapperClassName='basis-full sm:basis-[47%]'
                disabled={
                  settingsState.user.updateNames.isFetching || !isEditingNames
                }
                labelClassName='font-normal text-grey-900 mb-1'
                error={userErrors.lastName?.message}
                errorWrapperClassName='absolute top-15'
              />
            </div>
            <div className='flex basis-[100%] items-center justify-end lg:basis-[20%]'>
              <Button
                variant={isEditingNames ? 'plainOrange' : 'plainOrangeOutlined'}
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
          </div>
        </form>
      </FormWrapper>

      <FormWrapper title='Security Info'>
        <div className='flex flex-col gap-4'>
          <div className='flex flex-wrap items-center justify-between gap-4'>
            <FormInput
              placeholder={
                settingsState.user.data.email || 'yourmail@gmail.com'
              }
              label='Email'
              type='text'
              id='settings-email-input'
              variant='plain'
              wrapperClassName='basis-full sm:basis-[60%]'
              labelClassName='font-normal text-grey-900 mb-1'
              isDummy={true}
            />
            <div className='flex min-h-[69px] basis-full items-end sm:basis-[15%] justify-end'>
              <Button
                variant='plain'
                size='plain'
                onClick={handleEditEmail}
                className='w-full max-w-[120px]'
              >
                Edit
              </Button>
            </div>
          </div>
          <div className='flex flex-wrap items-center justify-between gap-4'>
            <FormInput
              placeholder='**********'
              label='Password'
              type='password'
              id='settings-password-input'
              variant='plain'
              wrapperClassName='basis-full sm:basis-[60%]'
              labelClassName='font-normal text-grey-900 mb-1'
              isDummy={true}
            />
            <div className='flex min-h-[69px] basis-full items-end sm:basis-[15%] justify-end'>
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
        </div>
      </FormWrapper> */}

      <FormWrapper title="Workspace profile">
        <form
          onSubmit={handleEditCompanyProfile}
          className='flex flex-col gap-4'
        >
          <div className='flex flex-wrap items-center justify-between'>
            <FormInput
              placeholder='Waltz'
              label='Company'
              type='text'
              {...companyRegister('companyName')}
              id='settings-companyName-input'
              variant='plain'
              wrapperClassName='basis-full md:basis-1/3 pr-0 md:pr-2 pb-3 md:pb-0'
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
              wrapperClassName='basis-full md:basis-1/3 pr-0 md:pr-2 pb-3 md:pb-0'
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
              label='Number of employees'
              options={employeesOptions}
              control={companyControl as unknown as Control<FieldValues>}
              wrapperClassName='basis-full md:basis-1/3'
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

      {/* <FormWrapper title='Connection Page (integrations)'>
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
      </FormWrapper> */}

      <FormWrapper title='Delete your Workspace'>
        <Button
          onClick={handleDeleteAccount}
          variant='danger'
          size='plain'
          disabled={isDeletingAccount}
        >
          Delete Account
        </Button>
      </FormWrapper>

      {/* {isEditingPassword && (
        <ModalChangePassword onClose={() => setIsEditingPassword(false)} />
      )}
      {isEditingEmail && (
        <ModalChangeEmail onClose={() => setIsEditingEmail(false)} />
      )} */}
      {isDeletingAccount && (
        <ModalDeleteAccount onClose={() => setIsDeletingAccount(false)} />
      )}
    </div>
  )
}

export default AccountSettingsForm
