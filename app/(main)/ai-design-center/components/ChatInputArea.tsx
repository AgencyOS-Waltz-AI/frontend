import Image from 'next/image';
import React from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

interface ChatInputAreaProps {
  prompt: string;
  setPrompt: (value: string) => void;
  isInputDisabled: () => boolean;
  error: string | null;
  isGenerating: boolean;
  isSettingsOpen: boolean;
  isResizeOpen: boolean;
  isTextEditorOpen: boolean;
  isAIReplaceMode: boolean;
  isAIBrushMode: boolean;
  isSettingsDisabled: boolean;
  areModelButtonsDisabled: boolean;
  handleGenerateImage: () => void;
  handleAIReplaceClick: () => void;
  handleAIBrushClick: () => void;
  closeAllOverlays: () => void;
  setIsSettingsOpen: (v: boolean) => void;
  setIsResizeOpen: (v: boolean) => void;
  setIsTextEditorOpen: (v: boolean) => void;
  onClickAddText: () => void;
}

const ChatInputArea: React.FC<ChatInputAreaProps> = ({
  prompt,
  setPrompt,
  isInputDisabled,
  error,
  isGenerating,
  isSettingsOpen,
  isResizeOpen,
  isTextEditorOpen,
  isAIReplaceMode,
  isAIBrushMode,
  isSettingsDisabled,
  areModelButtonsDisabled,
  handleGenerateImage,
  handleAIReplaceClick,
  handleAIBrushClick,
  closeAllOverlays,
  setIsSettingsOpen,
  setIsResizeOpen,
  setIsTextEditorOpen,
  onClickAddText,
}) => {
  const isMobile = useIsMobile();
  const isDisableGenerateImageButton = isInputDisabled() || isGenerating

  let mobileIcon = null;
  
  const handleOnKeyDowGenerateImage = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if(isDisableGenerateImageButton) return
    if (e.key === 'Enter'  && !e.shiftKey) {
      e.preventDefault() // Optional: prevent newline in textarea
      handleGenerateImage()
    }
  }

  if (isMobile) {
    if (!isSettingsDisabled) {
      mobileIcon = (
        <div className={`${isSettingsOpen ? 'bg-[#5c6167] rounded-full' : ''}`}>
          <Image
            src='/images/settings-icon.svg'
            alt='Settings'
            width={24}
            height={24}
            className={`cursor-pointer text-white ${isSettingsDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={() => {
              if (isSettingsDisabled) return;
              closeAllOverlays();
              setIsSettingsOpen(!isSettingsOpen);
              setIsResizeOpen(false);
              setIsTextEditorOpen(false);
            }}
          />
        </div>
      );
    } else {
      mobileIcon = (
        <>
        <div className={`rounded-full`}>
          <Image
            src='/images/crop.svg'
            alt='Crop'
            width={24}
            height={24}
            className={`cursor-pointer text-white ${areModelButtonsDisabled ? 'cursor-not-allowed opacity-50' : ''}`}
            onClick={() => {
              if (areModelButtonsDisabled) return;
              closeAllOverlays();
              setIsResizeOpen(!isResizeOpen);
              setIsSettingsOpen(false);
              setIsTextEditorOpen(false);
            }}
          />
        </div>
        <div className={`${isAIReplaceMode ? 'bg-[#5c6167] rounded-full' : ''}`}>
        <Image
          src='/images/rebase.svg'
          alt='Rebase'
          width={24}
          height={24}
          className={`cursor-pointer text-white ${areModelButtonsDisabled ? 'cursor-not-allowed opacity-50' : ''}`}
          onClick={() => {
            if (areModelButtonsDisabled) return;
            closeAllOverlays();
            setIsSettingsOpen(false);
            setIsResizeOpen(false);
            setIsTextEditorOpen(false);
            handleAIReplaceClick();
          }}
        />
      </div>
      <div className={`${isAIBrushMode ? 'bg-[#5c6167] rounded-full' : ''}`}>
      <Image
        src='/images/ai-brush.svg'
        alt='AI-Brush'
        width={24}
        height={24}
        className={`cursor-pointer text-white ${areModelButtonsDisabled ? 'cursor-not-allowed opacity-50' : ''}`}
        onClick={() => {
          if (areModelButtonsDisabled) return;
          closeAllOverlays();
          setIsSettingsOpen(false);
          setIsResizeOpen(false);
          setIsTextEditorOpen(false);
          handleAIBrushClick();
        }}
      />
    </div>
    <div className={` ${isTextEditorOpen ? 'bg-[#5c6167] rounded-full' : ''}`}>
          <Image
            src='/images/edit-text.svg'
            alt='Edit Text'
            width={24}
            height={24}
            className={`cursor-pointer text-white ${areModelButtonsDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={() => {
              if (areModelButtonsDisabled) return;
              closeAllOverlays();
              setIsTextEditorOpen(!isTextEditorOpen);
              setIsSettingsOpen(false);
              setIsResizeOpen(false);
              onClickAddText();
            }}
          />
        </div>
    </>
      );
    }
  }

  return (
    <div className='relative flex items-end'>
      <div className='flex flex-1 flex-col rounded-[20px] border border-gray-500 bg-gray-800 p-4'>
        <textarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          onKeyDown={handleOnKeyDowGenerateImage}
          disabled={isInputDisabled()}
          placeholder='Ask Walter...'
          className='h-[48px] min-w-[80px] w-full bg-gray-800 text-base text-white placeholder-gray-400 focus:outline-none resize-none rounded-md p-2 leading-[1.2] align-middle overflow-y-auto scrollbar-hide [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
        />
        <div className='mt-3 flex items-center justify-between gap-4'>
          <div className='relative flex items-center gap-4'>
            {isMobile ? mobileIcon : (
              <>
                <div className={`${isSettingsOpen ? 'bg-[#5c6167] rounded-full' : ''}`}>
                  <Image
                    src='/images/settings-icon.svg'
                    alt='Settings'
                    width={24}
                    height={24}
                    className={`cursor-pointer text-white ${isSettingsDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                    onClick={() => {
                      if (isSettingsDisabled) return;
                      closeAllOverlays();
                      setIsSettingsOpen(!isSettingsOpen);
                      setIsResizeOpen(false);
                      setIsTextEditorOpen(false);
                    }}
                  />
                </div>
                <div className={`rounded-full ${isResizeOpen ? 'bg-[#5c6167] rounded-full' : ' '}`}>
                  <Image
                    src='/images/crop.svg'
                    alt='Crop'
                    width={24}
                    height={24}
                    className={`cursor-pointer text-white ${areModelButtonsDisabled ? 'cursor-not-allowed opacity-50' : ''}`}
                    onClick={() => {
                      if (areModelButtonsDisabled) return;
                      closeAllOverlays();
                      setIsResizeOpen(!isResizeOpen);
                      setIsSettingsOpen(false);
                      setIsTextEditorOpen(false);
                    }}
                  />
                </div>
                <div className={`${isAIReplaceMode ? 'bg-[#5c6167] rounded-full' : ''}`}>
                  <Image
                    src='/images/rebase.svg'
                    alt='Rebase'
                    width={24}
                    height={24}
                    className={`cursor-pointer text-white ${areModelButtonsDisabled ? 'cursor-not-allowed opacity-50' : ''}`}
                    onClick={() => {
                      if (areModelButtonsDisabled) return;
                      closeAllOverlays();
                      setIsSettingsOpen(false);
                      setIsResizeOpen(false);
                      setIsTextEditorOpen(false);
                      handleAIReplaceClick();
                    }}
                  />
                </div>
                <div className={`${isAIBrushMode ? 'bg-[#5c6167] rounded-full' : ''}`}>
                  <Image
                    src='/images/ai-brush.svg'
                    alt='AI-Brush'
                    width={24}
                    height={24}
                    className={`cursor-pointer text-white ${areModelButtonsDisabled ? 'cursor-not-allowed opacity-50' : ''}`}
                    onClick={() => {
                      if (areModelButtonsDisabled) return;
                      closeAllOverlays();
                      setIsSettingsOpen(false);
                      setIsResizeOpen(false);
                      setIsTextEditorOpen(false);
                      handleAIBrushClick();
                    }}
                  />
                </div>
                <div className={` ${isTextEditorOpen ? 'bg-[#5c6167] rounded-full' : ''}`}>
                  <Image
                    src='/images/edit-text.svg'
                    alt='Edit Text'
                    width={24}
                    height={24}
                    className={`cursor-pointer text-white ${areModelButtonsDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                    onClick={() => {
                      if (areModelButtonsDisabled) return;
                      closeAllOverlays();
                      setIsTextEditorOpen(!isTextEditorOpen);
                      setIsSettingsOpen(false);
                      setIsResizeOpen(false);
                      onClickAddText();
                    }}
                  />
                </div>
              </>
            )}
          </div>
          <button
            onClick={handleGenerateImage}
            disabled={isDisableGenerateImageButton}
            className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition-colors ${
              isInputDisabled()
                ? 'cursor-not-allowed bg-gray-400'
                : 'bg-[#FE6434] hover:bg-[#e55a2f]'
            } disabled:opacity-50`}
          >
            <svg
              width='20'
              height='20'
              viewBox='0 0 20 20'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M9.96784 1.87581C9.97849 1.87527 9.98921 1.875 10 1.875C10.16 1.875 10.3199 1.93602 10.4419 2.05806L12.9419 4.55806C13.186 4.80214 13.186 5.19786 12.9419 5.44194C12.6979 5.68602 12.3021 5.68602 12.0581 5.44194L10.625 4.00888V17.5C10.625 17.8452 10.3452 18.125 10 18.125C9.65482 18.125 9.375 17.8452 9.375 17.5V4.00888L7.94194 5.44194C7.69786 5.68602 7.30214 5.68602 7.05806 5.44194C6.81398 5.19786 6.81398 4.80214 7.05806 4.55806L9.55806 2.05806C9.61798 1.99814 9.68704 1.95292 9.76076 1.92242C9.82507 1.89576 9.8948 1.87952 9.96784 1.87581Z'
                fill='white'
              />
            </svg>
          </button>
        </div>
      </div>
      {error && <p className='mt-2 text-sm text-red-500'>{error}</p>}
    </div>
  );
};

export default ChatInputArea; 