const aspectRatios = ['1:1', '9:16', '4:3', '3:2', '16:9', '3:4', '2:3']

export default function ResizePanel() {
  return (
    <div className="bg-white rounded-md p-6 shadow-md max-w-md w-full">
      <h2 className="text-lg font-semibold text-gray-800 mb-1">Resize</h2>
      <p className="text-sm text-gray-500 mb-4">Choose the appropriate aspect ratio.</p>

      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Width"
          defaultValue="1000"
          className="w-1/2 border px-2 py-1 rounded text-sm"
        />
        <input
          type="text"
          placeholder="Height"
          defaultValue="1000"
          className="w-1/2 border px-2 py-1 rounded text-sm"
        />
      </div>

      <div className="grid grid-cols-4 gap-2 mb-4">
        {aspectRatios.map((ratio, i) => (
          <button
            key={ratio}
            className={`px-2 py-1 text-xs rounded border ${
              i === 0 ? 'bg-orange-500 text-white' : 'text-gray-700'
            }`}
          >
            {ratio}
          </button>
        ))}
      </div>

      <button className="w-full bg-orange-500 text-white py-2 rounded-full hover:bg-orange-600">
        Resize
      </button>
    </div>
  )
}
