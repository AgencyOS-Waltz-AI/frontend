interface UrlInputProps {
  url: string
  onUrlChange: (value: string) => void
}

export const UrlInput = ({ url, onUrlChange }: UrlInputProps) => (
  <div>
    <label className='mb-2 block text-base font-medium text-gray-700'>
      URL
    </label>
    <input
      type='text'
      value={url}
      onChange={e => onUrlChange(e.target.value)}
      placeholder='Enter URL'
      className='w-full rounded-md border border-gray-300 px-3 py-2'
    />
    <p className='mt-1 text-sm text-gray-600'>The URL clicked</p>
  </div>
)
