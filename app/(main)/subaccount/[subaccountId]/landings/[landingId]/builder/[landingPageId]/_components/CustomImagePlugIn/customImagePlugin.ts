import { getCurrentUser } from '@/app/(main)/agency/(auth)/actions'
import { listAllAgencyFiles } from '@/lib/client-services'
import type { Editor } from 'grapesjs'

export default function customImagePlugin(editor: Editor) {
  const am = editor.AssetManager
  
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

  // Add event listener for asset manager open
  editor.on('asset:open', async () => {
    try {
      // Add loading spinner
      const assetManager = document.querySelector('.gjs-am-assets-cont')
      if (assetManager) {
        const spinner = createLoadingSpinner()
        assetManager.appendChild(spinner)
      }

      const userResponse = await getCurrentUser()
      const agencyId = userResponse.data?.Agency?.id
      
      if (!agencyId) {
        console.error('No agency ID found')
        return
      }

      const agencyImages = await listAllAgencyFiles(agencyId)
      
      if (!agencyImages) {
        console.error('No agency images found')
        return
      }

      // Transform agency images into asset format
      const assets = agencyImages.content.flatMap(folder => 
        folder.files.map(file => ({
          src: file.url,
          name: file.name,
          type: 'image',
          height: 'auto',
          width: 'auto'
        }))
      )

      // Add assets to asset manager
      am.add(assets)
    } catch (error) {
      console.error('Error loading agency images:', error)
    } finally {
      const spinner = document.getElementById('asset-manager-loader')
      spinner?.remove()
    }
  })

  // Add custom upload button
  editor.Commands.add('custom-image-upload', {
    run: () => {
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = 'image/*'
      input.onchange = async (e) => {
        const file = (e.target as HTMLInputElement).files?.[0]
        if (file) {
          try {
            const userResponse = await getCurrentUser()
            const agencyId = userResponse.data?.Agency?.id
            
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
