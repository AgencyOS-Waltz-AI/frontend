import { X, Search } from 'lucide-react'
import Button from '../ui/Button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '../ui/select'
import Input from '../ui/Input'
import { useState } from 'react'
import { device_type } from '@/context/analytics-context/types'
import {
  desktopFields,
  kpisFields,
  trafficSourcesFields,
  userSegmentsFields
} from '@/utils/constants'
import { FixedSizeList as List, ListChildComponentProps } from 'react-window'

export interface IDialogFilterState {
  device_type: device_type
  user_segment: string
  kpi?: string
  traffic_source?: string
  locations?: string[]
  location_type?: string
  modeling_data_type?: string
}
interface IAnalyticsFilterModal {
  isOpen: boolean
  onClose: () => void
  onApply: (IDialogFilters: IDialogFilterState) => void
  onClear: () => void
  isClickStreamFilter?: boolean
  isUserBehaviourFilter?: boolean
  isSpeedPerformanceFilter?: boolean
  isPredictiveModellingFilter?: boolean
  analyticsType?: string
  isDropOffAnalysisFilter?: boolean
  locationData?: {
    loading: boolean
    states: ILocation[]
    cities: ILocation[]
    countries: ILocation[]
  }
}

interface ILocation {
  name: string
  code: string
}

const AnalyticsFilterModal = ({
  isOpen,
  onClose,
  onApply,
  onClear,
  isClickStreamFilter,
  isUserBehaviourFilter,
  isSpeedPerformanceFilter,
  isPredictiveModellingFilter,
  analyticsType,
  isDropOffAnalysisFilter,
  locationData
}: IAnalyticsFilterModal) => {
  const [search, setSearch] = useState<string>('')
  const locationData_ = locationData
    ? locationData
    : { loading: false, states: [], cities: [], countries: [] }

  const { loading, states, cities, countries } = locationData_

  const [dialogFilters, setDialogFilters] = useState<IDialogFilterState>({
    device_type: device_type.desktop,
    user_segment: '',
    kpi: '',
    traffic_source: '',
    locations: [],
    location_type: '',
    modeling_data_type: 'predictive, historical'
  })

  const [locationType, setLocationType] = useState<
    'country' | 'state' | 'city' | '' | 'continent'
  >('')
  const [locations, setLocations] = useState<{
    country: string
    state: string
    city: string
  }>({
    country: '',
    city: '',
    state: ''
  })

  function handleDialogFilterChange(
    updatedFilters: Partial<IDialogFilterState>
  ) {
    setDialogFilters(dialogFilters => ({
      ...dialogFilters,
      ...updatedFilters
    }))
  }

  const customFields = [
    desktopFields,
    userSegmentsFields,
    trafficSourcesFields,
    ...(isClickStreamFilter ||
    isUserBehaviourFilter ||
    isSpeedPerformanceFilter ||
    isPredictiveModellingFilter
      ? []
      : [kpisFields])
  ].filter(item =>
    item.metaData.find(data => data.includes(search.toLowerCase()))
  )

  if (!isOpen) return null

  return (
    <div className='fixed inset-0 z-50 flex items-start justify-end'>
      <div className='fixed inset-0 bg-black/50' onClick={onClose} />
      <div className='relative flex h-full w-[400px] flex-col bg-white'>
        <div className='p-6'>
          <div className='flex items-center justify-between'>
            <h2 className='text-lg font-semibold'>Filter</h2>
            <Button variant='ghost' size='icon' onClick={onClose}>
              <X className='h-4 w-4' />
            </Button>
          </div>

          <div className='relative mt-6'>
            <Input
              type='text'
              name='filter-search'
              id='filter-search'
              value={search}
              onChange={value => setSearch(value)}
              placeholder='Search by filter'
              className='h-11 w-full rounded-lg border pl-10'
            />
            <Search className='absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400' />
          </div>
        </div>

        <div className='flex-1 overflow-y-auto px-6'>
          {/* <div className='mb-4 space-y-6'>
            <label className='text-sm text-gray-600'>Device type</label>
            <Select
              defaultValue={dialogFilters.device_type}
              onValueChange={value =>
                handleDialogFilterChange({
                  device_type: value as device_type
                })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder='Select device type' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={device_type.desktop}>Desktop</SelectItem>
                <SelectItem value={device_type.mobile}>Mobile</SelectItem>
                <SelectItem value={device_type.tab}>Tablet</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className='mb-4 space-y-2'>
            <label className='text-sm text-gray-600'>User segments</label>
            <Select
              onValueChange={value =>
                handleDialogFilterChange({
                  user_segment: value
                })
              }
              value={dialogFilters.user_segment}
            >
              <SelectTrigger>
                <SelectValue placeholder='Select user segment' />
              </SelectTrigger>
              <SelectContent>
                {userSegments.map(segment => (
                  <SelectItem value={segment} key={segment}>
                    {segment}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className='mb-4 space-y-2'>
            <label className='text-sm text-gray-600'>Traffic source</label>
            <Select
              onValueChange={value =>
                handleDialogFilterChange({
                  traffic_source: value
                })
              }
              value={dialogFilters.traffic_source}
            >
              <SelectTrigger>
                <SelectValue placeholder='Select traffic source' />
              </SelectTrigger>
              <SelectContent>
                {trafficSources.map((item, index) => (
                  <SelectItem key={index} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className='mb-4 space-y-2'>
            <label className='text-sm text-gray-600'>KPIs</label>
            <Select
              onValueChange={value =>
                handleDialogFilterChange({
                  kpi: value
                })
              }
              value={dialogFilters.kpi}
            >
              <SelectTrigger>
                <SelectValue placeholder='Select KPI' />
              </SelectTrigger>
              <SelectContent>
                {kpis.map(kpi => (
                  <SelectItem value={kpi} key={kpi}>
                    {kpi}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div> */}

          {customFields.map(customField => (
            <div key={customField.key} className='mb-4 space-y-2'>
              <label className='text-sm text-gray-600'>
                {customField.label}
              </label>
              <Select
                onValueChange={value =>
                  handleDialogFilterChange({
                    [customField.key]: value
                  })
                }
                value={
                  dialogFilters[
                    customField.key as keyof Omit<
                      IDialogFilterState,
                      'locations' | 'location_type'
                    >
                  ]
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder={customField.placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {customField.options.map((item, index) => (
                    <SelectItem key={index} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}

          {!isClickStreamFilter &&
            !isDropOffAnalysisFilter &&
            !isSpeedPerformanceFilter &&
            !isPredictiveModellingFilter && (
              <>
                <div className='mb-4 space-y-2'>
                  <label className='text-sm text-gray-600'>
                    Location(Country)
                  </label>
                  <Select
                    value={locations.country}
                    onValueChange={value => {
                      setLocationType('country')
                      setLocations(locations => ({
                        ...locations,
                        country: value
                      }))
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder='Select country' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='germany'>Germany</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className='mb-4 space-y-2'>
                  <label className='text-sm text-gray-600'>
                    Location(State)
                  </label>
                  <Select
                    value={locations.state}
                    disabled={!locations.country}
                    onValueChange={value => {
                      setLocationType('state')
                      setLocations(locations => ({
                        ...locations,
                        state: value
                      }))
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder='Select state' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='growtsia'>growtsia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className='mb-4 space-y-2'>
                  <label className='text-sm text-gray-600'>
                    Location(City)
                  </label>
                  <Select
                    value={locations.city}
                    disabled={!locations.state}
                    onValueChange={value => {
                      setLocationType('city')
                      setLocations(locations => ({
                        ...locations,
                        city: value
                      }))
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder='Select city' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='gletsy-heeg'>gletsy-heeg</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}
          {isSpeedPerformanceFilter && (
            <>
              <div className='mb-4 space-y-2'>
                <label className='text-sm text-gray-600'>
                  Select Location Type
                </label>
                <Select
                  value={locationType}
                  onValueChange={(
                    value: 'country' | 'state' | 'city' | '' | 'continent'
                  ) => {
                    setLocationType(value)
                    setLocations({
                      city: '',
                      country: '',
                      state: ''
                    })
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder='Select Location Type' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='country'>Country</SelectItem>
                    <SelectItem value='state'>State</SelectItem>
                    <SelectItem value='city'>City</SelectItem>
                    {/* <SelectItem value='continent'>Continents</SelectItem> */}
                  </SelectContent>
                </Select>
                {loading && <div>Loading...</div>}
                {locationType && (
                  <div className='mb-4 space-y-2'>
                    <label className='text-sm text-gray-600'>
                      Location(
                      {locationType === 'continent' ? 'country' : locationType})
                    </label>
                    <Select
                      value={
                        locations[
                          locationType === 'continent'
                            ? 'country'
                            : (locationType as 'country' | 'state' | 'city')
                        ]
                      }
                      onValueChange={value => {
                        setLocations(prev => {
                          const typeKey =
                            locationType === 'continent'
                              ? 'country'
                              : locationType
                          const currentString =
                            prev[typeKey as 'country' | 'state' | 'city'] || ''

                          if (currentString.includes(value)) {
                            const updatedString = currentString
                              .split(', ')
                              .filter(item => item !== value)
                              .join(', ')
                            return { ...prev, [typeKey]: updatedString }
                          } else {
                            const updatedString = currentString
                              ? `${currentString}, ${value}`
                              : value
                            return { ...prev, [typeKey]: updatedString }
                          }
                        })
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue
                          placeholder={`Select ${locationType === 'continent' ? 'Country' : locationType}`}
                        >
                          {locations[
                            locationType === 'continent'
                              ? 'country'
                              : (locationType as 'country' | 'state' | 'city')
                          ] ||
                            `Select ${locationType === 'continent' ? 'Country' : locationType}`}
                        </SelectValue>
                      </SelectTrigger>

                      <SelectContent>
                        {locationType === 'country' ||
                        locationType === 'continent' ? (
                          countries?.map(item => (
                            <SelectItem key={item.code} value={item?.name}>
                              {item?.name}
                            </SelectItem>
                          ))
                        ) : locationType === 'state' ||
                          locationType === 'city' ? (
                          <List
                            height={300} // Adjust height as needed
                            itemCount={
                              locationType === 'state'
                                ? states.length
                                : cities.length
                            }
                            itemSize={35} // Adjust based on item height
                            width='100%'
                          >
                            {({ index, style }: ListChildComponentProps) => {
                              const item =
                                locationType === 'state'
                                  ? states[index]
                                  : cities[index]
                              return (
                                <div style={style} key={item.code}>
                                  <SelectItem value={item.name}>
                                    {item.name}
                                  </SelectItem>
                                </div>
                              )
                            }}
                          </List>
                        ) : null}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>
            </>
          )}

          {analyticsType === 'predictive_modeling' && (
            <div className='mb-4 space-y-2'>
              <label className='text-sm text-gray-600'>Data</label>
              <Select
                onValueChange={value =>
                  handleDialogFilterChange({
                    modeling_data_type: value
                  })
                }
                value={dialogFilters.modeling_data_type}
              >
                <SelectTrigger>
                  <SelectValue placeholder='Select data type' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='predictive, historical'>
                    Predictive modeling, Historical modeling
                  </SelectItem>
                  <SelectItem value='historical'>
                    Historical modeling
                  </SelectItem>
                  <SelectItem value='predictive'>
                    Predictive modeling
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        <div className='flex justify-end gap-4 border-t bg-white p-4'>
          <Button
            variant='ghost'
            onClick={() => {
              setDialogFilters({
                device_type: device_type.desktop,
                user_segment: '',
                kpi: '',
                traffic_source: '',
                locations: [],
                location_type: ''
              })
              setLocations({
                city: '',
                country: '',
                state: ''
              })
              setLocationType('')
              onClear()
            }}
            className='rounded-full border text-gray-600 hover:bg-gray-100'
          >
            Clear All
          </Button>
          <Button
            onClick={() => {
              const filters = {
                ...dialogFilters,
                ...(isClickStreamFilter
                  ? {}
                  : {
                      kpi: dialogFilters.kpi,
                      location_type: locationType,
                      locations: isSpeedPerformanceFilter
                        ? locationType
                          ? locations[
                              locationType === 'continent'
                                ? 'country'
                                : (locationType as 'country' | 'state' | 'city')
                            ]?.split(', ')
                          : []
                        : Object.values(locations).filter(item => item)
                    })
              }

              // Remove kpi and location fields for click stream
              if (isClickStreamFilter) {
                delete filters.kpi
                delete filters.location_type
                delete filters.locations
              }
              if (isSpeedPerformanceFilter) {
                delete filters.kpi
                delete filters.modeling_data_type
              }

              onApply(filters)
            }}
            className='rounded-full bg-blue-600 px-8 text-white hover:bg-blue-700'
          >
            Apply
          </Button>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsFilterModal
