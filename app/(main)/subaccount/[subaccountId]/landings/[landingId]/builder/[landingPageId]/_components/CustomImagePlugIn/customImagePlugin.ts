import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import { listAllAgencyFiles } from '@/lib/client-services'
import type { Asset, Editor } from 'grapesjs'

export default function customImagePlugin(editor: Editor, agencyId?: string) {
  const am = editor.AssetManager
  const pageSize = 5
  let isLoading = false
  let hasMoreImages = true
  const loadedImageKeys = new Set<string>()
  let nextContinuationToken: string | null = null

  // Initialize with any existing assets
  am.add(am.getConfig().assets || [])

  // Create loading spinner element
  const createLoadingSpinner = () => {
    const spinner = document.createElement('div')
    spinner.id = 'asset-manager-loader'
    spinner.innerHTML = `
      <div style="
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(255, 255, 255, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 100;
      ">
        <div style="
          width: 40px;
          height: 40px;
          border: 4px solid #f3f3f3;
          border-top: 4px solid #3498db;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        "></div>
      </div>
      <style>
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      </style>
    `
    return spinner
  }

  // Function to load images with pagination
  const loadImages = async () => {
    if (isLoading || !hasMoreImages) {
      // console.log(
      //   'Skipping load - isLoading:',
      //   isLoading,
      //   'hasMoreImages:',
      //   hasMoreImages
      // )
      return
    }

    try {
      isLoading = true

      if (!agencyId) {
        console.error('No agency ID provided')
        return
      }

      // Show loading indicator
      const loadingIndicator = document.createElement('div')
      loadingIndicator.className = 'loading-indicator'
      loadingIndicator.style.position = 'absolute'
      loadingIndicator.style.bottom = '10px'
      loadingIndicator.style.left = '75%'
      loadingIndicator.style.transform = 'translateX(-50%)'
      loadingIndicator.style.fontSize = '14px'
      loadingIndicator.style.color = '#ffffff'
      loadingIndicator.style.fontWeight = 'bold'
      loadingIndicator.style.textAlign = 'center'
      loadingIndicator.innerHTML =
        '<div class="spinner"></div><p>Load more...</p>'

      am.getContainer().appendChild(loadingIndicator)

      const agencyImages = await listAllAgencyFiles(
        agencyId,
        pageSize,
        nextContinuationToken || ''
      )

      if (!agencyImages) {
        console.error('No agency images found')
        loadingIndicator.remove()
        return
      }

      nextContinuationToken = agencyImages?.next_continuation_token || null
      hasMoreImages = !!nextContinuationToken

      // If no more images to load, show message and return
      // if (!hasMoreImages) {
      //   const noMoreImages = document.createElement('div')
      //   noMoreImages.className = 'no-more-images'
      //   noMoreImages.innerHTML = '<p>No more images to load</p>'
      //   am.getContainer().appendChild(noMoreImages)
      //   loadingIndicator.remove()
      //   return
      // }

      // Transform files into asset format and filter out already loaded images
      const newAssets = agencyImages.content.flatMap(folder =>
        folder.files
          .filter(file => !loadedImageKeys.has(file.key))
          .map(file => {
            loadedImageKeys.add(file.key)
            return {
              src: file.url,
              name: file.name,
              type: 'image',
              height: 'auto',
              width: 'auto'
            }
          })
      )

      // Add new assets to asset manager at the bottom
      if (newAssets.length > 0) {
        // Get the container element
        const container = am.getContainer()
        // Get existing assets
        const existingAssets = am
          .getAll()
          .models.map((model: { attributes: Asset }) => model.attributes)
        // Clear the current assets
        am.remove(am.getAll().models)
        // Add all assets (existing + new)
        am.add([...newAssets, ...existingAssets])
        // Scroll to the bottom of the container
        container.scrollTop = container.scrollHeight
      }

      // Remove loading indicator
      loadingIndicator.remove()

      // If no new assets were loaded and we have a continuation token, show a message
      // if (newAssets.length === 0 && nextContinuationToken) {
      //   const noMoreImages = document.createElement('div')
      //   noMoreImages.className = 'no-more-images'
      //   noMoreImages.innerHTML = '<p>No more images to load</p>'
      //   am.getContainer().appendChild(noMoreImages)
      // }
    } catch (error) {
      console.error('Error loading images:', error)
      // Show error message
      const errorMessage = document.createElement('div')
      errorMessage.className = 'error-message'
      errorMessage.innerHTML = '<p>Error loading images. Please try again.</p>'
      am.getContainer().appendChild(errorMessage)
    } finally {
      isLoading = false
    }
  }

  // Add event listener for asset manager open
  editor.on('asset:open', async () => {
    // console.log('Asset manager opened')
    // Reset state when asset manager is opened
    hasMoreImages = true
    loadedImageKeys.clear()

    // Add loading spinner
    const assetManager = document.querySelector('.gjs-am-assets')
    if (assetManager) {
      const spinner = createLoadingSpinner()
      assetManager.appendChild(spinner)
    }

    // Load initial images
    await loadImages()

    // Remove spinner
    const spinner = document.getElementById('asset-manager-loader')
    spinner?.remove()

    // Add scroll event listener for infinite loading
    const assetsContainer = document.querySelector('.gjs-am-assets')
    if (assetsContainer) {
      const handleScroll = () => {
        const { scrollTop, scrollHeight, clientHeight } =
          assetsContainer as HTMLElement
        const isNearBottom = scrollHeight - scrollTop <= clientHeight + 100
        if (isNearBottom && !isLoading && hasMoreImages) {
          loadImages()
        }
      }

      // Use both scroll and wheel events to ensure we catch all scroll actions
      assetsContainer.addEventListener('scroll', handleScroll)
      assetsContainer.addEventListener('wheel', handleScroll)

      // Clean up event listeners when asset manager is closed
      editor.on('asset:close', () => {
        // console.log('Asset manager closed')
        assetsContainer.removeEventListener('scroll', handleScroll)
        assetsContainer.removeEventListener('wheel', handleScroll)
      })
    }
  })

  // Add custom upload button
  editor.Commands.add('custom-image-upload', {
    run: () => {
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = 'image/*'
      input.onchange = async e => {
        const file = (e.target as HTMLInputElement).files?.[0]
        if (file) {
          try {
            const userResponse = getUserData()
            const agencyId = userResponse?.agencyId

            if (!agencyId) {
              console.error('No agency ID found')
              return
            }

            // console.log('File to upload:', file)
          } catch (error) {
            console.error('Error uploading image:', error)
          }
        }
      }
      input.click()
    }
  })
}
