'use client'

import '@grapesjs/studio-sdk/style'
import StudioEditor from '@grapesjs/studio-sdk/react'
import { v4 as uuidv4 } from 'uuid'

export default function StudioPage() {
  const projectId = uuidv4()
  const userId = uuidv4()

  return (
    <div className='h-screen w-full'>
      <StudioEditor
        options={{
          licenseKey:
            'c5b345b5c65f4954bdf250d9d845346538ffcd46f8fc42698d04ce992ff55a3f',
          project: {
            type: 'web',
            id: projectId
          },
          identity: {
            id: userId
          },
          assets: {
            storageType: 'cloud'
          },
          storage: {
            type: 'cloud',
            autosaveChanges: 100,
            autosaveIntervalMs: 10000
          }
        }}
      />
    </div>
  )
}
