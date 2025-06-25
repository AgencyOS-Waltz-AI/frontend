'use client'

import Button from '@/components/ui/Button'
import { Loader2 } from 'lucide-react'
import type React from 'react'

import { useState, useRef, useEffect } from 'react'

interface ColorPickerProps {
  onSelect: (color: string) => void
  onCancel: () => void
  loading: boolean
}

export function ColorPicker({ onSelect, onCancel, loading }: ColorPickerProps) {
  const [color, setColor] = useState('#FF0000')
  const [hexValue, setHexValue] = useState('FF0000')
  const [rgbValues, setRgbValues] = useState({ r: 255, g: 0, b: 0 })

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sliderRef = useRef<HTMLCanvasElement>(null)
  const pickerCircleRef = useRef<HTMLDivElement>(null)
  const sliderThumbRef = useRef<HTMLDivElement>(null)


  useEffect(() => {
    const canvas = canvasRef.current
    const slider = sliderRef.current

    if (canvas && slider) {
      const canvasContext = canvas.getContext('2d')
      const sliderContext = slider.getContext('2d')

      if (canvasContext && sliderContext) {

        const gradientH = canvasContext.createLinearGradient(
          0,
          0,
          canvas.width,
          0
        )
        gradientH.addColorStop(0, '#fff')
        gradientH.addColorStop(1, '#ff0000')
        canvasContext.fillStyle = gradientH
        canvasContext.fillRect(0, 0, canvas.width, canvas.height)

        const gradientV = canvasContext.createLinearGradient(
          0,
          0,
          0,
          canvas.height
        )
        gradientV.addColorStop(0, 'rgba(0,0,0,0)')
        gradientV.addColorStop(1, '#000')
        canvasContext.fillStyle = gradientV
        canvasContext.fillRect(0, 0, canvas.width, canvas.height)


        const hueGradient = sliderContext.createLinearGradient(
          0,
          0,
          slider.width,
          0
        )
        hueGradient.addColorStop(0, '#ff0000')
        hueGradient.addColorStop(1 / 6, '#ffff00')
        hueGradient.addColorStop(2 / 6, '#00ff00')
        hueGradient.addColorStop(3 / 6, '#00ffff')
        hueGradient.addColorStop(4 / 6, '#0000ff')
        hueGradient.addColorStop(5 / 6, '#ff00ff')
        hueGradient.addColorStop(1, '#ff0000')
        sliderContext.fillStyle = hueGradient
        sliderContext.fillRect(0, 0, slider.width, slider.height)
      }
    }
  }, [])


  const updateColorPicker = (hue: string) => {
    const canvas = canvasRef.current
    if (canvas) {
      const context = canvas.getContext('2d')
      if (context) {
        context.clearRect(0, 0, canvas.width, canvas.height)

        const gradientH = context.createLinearGradient(0, 0, canvas.width, 0)
        gradientH.addColorStop(0, '#fff')
        gradientH.addColorStop(1, hue)
        context.fillStyle = gradientH
        context.fillRect(0, 0, canvas.width, canvas.height)

        const gradientV = context.createLinearGradient(0, 0, 0, canvas.height)
        gradientV.addColorStop(0, 'rgba(0,0,0,0)')
        gradientV.addColorStop(1, '#000')
        context.fillStyle = gradientV
        context.fillRect(0, 0, canvas.width, canvas.height)
      }
    }
  }

  const handleCanvasInteraction = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current
    const pickerCircle = pickerCircleRef.current

    if (canvas && pickerCircle) {
      const rect = canvas.getBoundingClientRect()

      const scaleX = canvas.width / rect.width
      const scaleY = canvas.height / rect.height
      const x = Math.max(0, Math.min(canvas.width - 1, (clientX - rect.left) * scaleX))
      const y = Math.max(0, Math.min(canvas.height - 1, (clientY - rect.top) * scaleY))


      pickerCircle.style.left = `${((x / canvas.width) * rect.width)}px`
      pickerCircle.style.top = `${((y / canvas.height) * rect.height)}px`

      const context = canvas.getContext('2d')
      if (context) {
        const imageData = context.getImageData(Math.round(x), Math.round(y), 1, 1).data
        const r = imageData[0]
        const g = imageData[1]
        const b = imageData[2]

        const hex = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
        setColor(hex)
        setHexValue(hex.substring(1).toUpperCase())
        setRgbValues({ r, g, b })
      }
    }
  }


  const handleCanvasMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    e.preventDefault()
    handleCanvasInteraction(e.clientX, e.clientY)
    const moveHandler = (moveEvent: MouseEvent) => {
      handleCanvasInteraction(moveEvent.clientX, moveEvent.clientY)
    }
    const upHandler = () => {
      window.removeEventListener('mousemove', moveHandler)
      window.removeEventListener('mouseup', upHandler)
    }
    window.addEventListener('mousemove', moveHandler)
    window.addEventListener('mouseup', upHandler)
  }


  const handleSliderClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const slider = sliderRef.current
    const sliderThumb = sliderThumbRef.current
    const pickerCircle = pickerCircleRef.current
    const canvas = canvasRef.current

    if (slider && sliderThumb && canvas) {
      const rect = slider.getBoundingClientRect()
      const x = Math.max(0, Math.min(slider.width, e.clientX - rect.left))

      sliderThumb.style.left = `${x}px`

      const context = slider.getContext('2d')
      if (context) {
        const imageData = context.getImageData(Math.round(x), 1, 1, 1).data
        const r = imageData[0]
        const g = imageData[1]
        const b = imageData[2]

        const hue = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
        updateColorPicker(hue)

        // Update color based on current picker position
        if (pickerCircle) {
          const canvasRect = canvas.getBoundingClientRect();
          const pickerStyle = window.getComputedStyle(pickerCircle);

          // Get current picker position
          const pickerX = parseFloat(pickerStyle.left) || canvasRect.width / 2;
          const pickerY = parseFloat(pickerStyle.top) || canvasRect.height / 2;

          // Calculate relative position within canvas
          const relX = pickerX / canvasRect.width;
          const relY = pickerY / canvasRect.height;

          // Get color at that position
          const canvasContext = canvas.getContext('2d');
          if (canvasContext) {
            // Need to update canvas first with new hue before getting pixel data
            setTimeout(() => {
              // Get updated color at current picker position
              const pixelX = Math.round(relX * canvas.width);
              const pixelY = Math.round(relY * canvas.height);

              const pixelData = canvasContext.getImageData(pixelX, pixelY, 1, 1).data;
              const newR = pixelData[0];
              const newG = pixelData[1];
              const newB = pixelData[2];

              const newHex = `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
              setColor(newHex);
              setHexValue(newHex.substring(1).toUpperCase());
              setRgbValues({ r: newR, g: newG, b: newB });
            }, 0);
          }
        }
      }
    }
  }

  // Add slider drag functionality for better UX
  const handleSliderMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    handleSliderClick(e);

    const moveHandler = (moveEvent: MouseEvent) => {
      const sliderEvent = {
        ...e,
        clientX: moveEvent.clientX,
        clientY: moveEvent.clientY
      } as React.MouseEvent<HTMLCanvasElement>;
      handleSliderClick(sliderEvent);
    };

    const upHandler = () => {
      window.removeEventListener('mousemove', moveHandler);
      window.removeEventListener('mouseup', upHandler);
    };

    window.addEventListener('mousemove', moveHandler);
    window.addEventListener('mouseup', upHandler);
  }


  const handleHexChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
      .replace(/[^0-9A-Fa-f]/g, '')
      .substring(0, 6)
      .toUpperCase()
    setHexValue(value)

    if (value.length === 6) {
      const hex = `#${value}`
      setColor(hex)


      const r = Number.parseInt(value.substring(0, 2), 16)
      const g = Number.parseInt(value.substring(2, 4), 16)
      const b = Number.parseInt(value.substring(4, 6), 16)
      setRgbValues({ r, g, b })
    }
  }


  const handleRgbChange = (channel: 'r' | 'g' | 'b', value: string) => {
    const numValue = Math.max(0, Math.min(255, Number.parseInt(value) || 0))
    const newRgb = { ...rgbValues, [channel]: numValue }
    setRgbValues(newRgb)

    const hex = `#${newRgb.r.toString(16).padStart(2, '0')}${newRgb.g.toString(16).padStart(2, '0')}${newRgb.b.toString(16).padStart(2, '0')}`
    setColor(hex)
    setHexValue(hex.substring(1).toUpperCase())
  }

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40'>
      <div className='max-w-[320px] sm:max-w-[420px] rounded-2xl bg-white p-6 shadow-2xl flex flex-col items-end max-h-[95vh] overflow-y-auto'>
        <div className='relative mb-6 w-full flex justify-center'>
          <canvas
            ref={canvasRef}
            width={319}
            height={238}
            className='rounded-lg w-full max-w-[450px] h-[238px] bg-white shadow-sm'
            onMouseDown={handleCanvasMouseDown}
            style={{ display: 'block', touchAction: 'none' }}
          />
          <div
            ref={pickerCircleRef}
            className='pointer-events-none absolute h-8 w-8 rounded-full border-4 border-white shadow-lg'
            style={{
              left: '50%',
              top: '50%',
              backgroundColor: color,
              transform: 'translate(-50%, -50%)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
            }}
          />
        </div>

        <div className='relative mb-6 w-full flex justify-center'>
          <canvas
            ref={sliderRef}
            width={450}
            height={100}
            className='rounded-lg w-full max-w-[420px] h-6 bg-white shadow-sm'
            onClick={handleSliderClick}
            onMouseDown={handleSliderMouseDown}
            style={{ display: 'block', cursor: 'pointer' }}
          />
          <div
            ref={sliderThumbRef}
            className='pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 h-6 w-6 rounded-full border-4 border-white shadow-lg'
            style={{ left: '2px', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
          />
        </div>

        <div className='mb-8 w-full flex flex-row gap-4 items-end'>
          <div className='flex-1'>
            <label className='mb-2 block text-sm font-semibold text-gray-700'>Hex</label>
            <div className='relative'>
              <span className='absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 font-semibold text-xs'>#</span>
              <input
                type='text'
                value={hexValue}
                onChange={handleHexChange}
                className='w-full h-10 rounded-xl border border-gray-300 py-2 pl-7 pr-3 text-base font-Inter focus:outline-none focus:ring-2 focus:ring-gray-300 bg-white shadow-sm'
                style={{ boxSizing: 'border-box' }}
              />
            </div>
          </div>
          <div className='flex-1'>
            <label className='mb-2 block text-sm font-semibold text-gray-700'>R</label>
            <input
              type='number'
              min='0'
              max='255'
              value={rgbValues.r}
              onChange={e => handleRgbChange('r', e.target.value)}
              className='w-full h-10 rounded-xl border border-gray-300 px-3 py-2 text-base font-mono focus:outline-none focus:ring-2 focus:ring-gray-300 bg-white shadow-sm'
              style={{ boxSizing: 'border-box' }}
            />
          </div>
          <div className='flex-1'>
            <label className='mb-2 block text-sm font-semibold text-gray-700'>G</label>
            <input
              type='number'
              min='0'
              max='255'
              value={rgbValues.g}
              onChange={e => handleRgbChange('g', e.target.value)}
              className='w-full h-10 rounded-xl border border-gray-300 px-3 py-2 text-base font-mono focus:outline-none focus:ring-2 focus:ring-gray-300 bg-white shadow-sm'
              style={{ boxSizing: 'border-box' }}
            />
          </div>
          <div className='flex-1'>
            <label className='mb-2 block text-sm font-semibold text-gray-700'>B</label>
            <input
              type='number'
              min='0'
              max='255'
              value={rgbValues.b}
              onChange={e => handleRgbChange('b', e.target.value)}
              className='w-full h-10 rounded-xl border border-gray-300 px-3 py-2 text-base font-mono focus:outline-none focus:ring-2 focus:ring-gray-300 bg-white shadow-sm'
              style={{ boxSizing: 'border-box' }}
            />
          </div>
        </div>

        <div className='flex w-md justify-start gap-3 mt-2 ml-30 align-items-end'>
          <button
            type='button'
            onClick={onCancel}
            className='rounded-full border border-gray-300 bg-gray-50 px-6 py-2 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-100 transition-colors h-10 min-w-[80px]'
          >
            Cancel
          </button>
          <button
            type='button'
            disabled={loading}
            onClick={() => onSelect(color)}
            className='rounded-full bg-primary-500 px-6 py-2 text-base font-medium text-white shadow-sm hover:bg-primary-600 transition-colors h-10 min-w-[80px] flex items-center justify-center'
          >
            {loading ? <Loader2 className='w-4 h-4 animate-spin' /> : 'Save'}
          </button>
        </div>
      </div>
    </div>
  )
}