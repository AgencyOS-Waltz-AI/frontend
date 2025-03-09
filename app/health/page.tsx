'use client'

import React, { useState, useTransition } from 'react'
import { deleteUserAction } from './actions'

export default function Health() {
  const [pending, startTransition] = useTransition()
  const [message, setMessage] = useState<string | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    startTransition(async () => {
      await deleteUserAction(formData)
      setMessage('User deletion process triggered.')
    })
  }

  return (
    <div>
      <h1>Health Check</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor='email'>Email:</label>
          <input id='email' name='email' type='email' />
        </div>
        <div>
          <label htmlFor='deletionReason'>Deletion Reason:</label>
          <input
            id='deletionReason'
            name='deletionReason'
            type='text'
            required
          />
        </div>
        <button type='submit' disabled={pending}>
          {pending ? 'Processing...' : 'Delete User'}
        </button>
      </form>
      {message && (
        <div>
          <h2>Result:</h2>
          <p>{message}</p>
        </div>
      )}
    </div>
  )
}
