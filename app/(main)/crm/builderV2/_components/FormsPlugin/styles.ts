import { FormStyles } from './types'

const baseInputStyles = {
  padding: '0.75rem',
  'font-size': '1rem',
  'border-radius': '6px',
  border: '2px solid rgba(0, 0, 0, 0.2)',
  'background-color': 'var(--background)',
  color: 'var(--foreground)',
  transition: 'all 0.2s ease',
  width: '100%',
  //   'box-shadow': '0 2px 4px rgba(0, 0, 0, 0.05)',
  '&:hover': {
    border: '2px solid var(--primary-light)'
  },
  '&:focus': {
    outline: 'none',
    border: '2px solid var(--primary)',
    'box-shadow': '0 0 0 3px var(--primary-light)'
  },
  '&:disabled': {
    'background-color': 'var(--muted)',
    cursor: 'not-allowed'
  }
}

export const formStyles: FormStyles = {
  form: {
    padding: '2rem',
    'max-width': '600px',
    margin: '0 auto',
    'background-color': 'var(--background)',
    'border-radius': '8px',
    'box-shadow': '0 2px 4px rgba(0, 0, 0, 0.1)'
  },

  formGroup: {
    marginBottom: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },

  label: {
    fontSize: '0.875rem',
    fontWeight: '500',
    color: 'var(--foreground)',
    marginBottom: '0.25rem'
  },

  input: {
    ...baseInputStyles
  },

  textarea: {
    ...baseInputStyles,
    minHeight: '120px',
    resize: 'vertical'
  },

  select: {
    ...baseInputStyles,
    appearance: 'none',
    'padding-right': '2.5rem',
    'background-image': `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
    'background-repeat': 'no-repeat',
    'background-position': 'right 0.75rem center',
    'background-size': '1rem',
    cursor: 'pointer',
    'min-width': '200px',

    '&:hover': {
      'border-color': 'var(--primary)',
      'background-color': 'var(--background)'
    },

    '&:focus': {
      outline: 'none',
      'border-color': 'var(--primary)',
      'box-shadow': '0 0 0 3px var(--primary-light)',
      'background-color': 'var(--background)'
    },

    '&:disabled': {
      'background-color': 'var(--muted)',
      cursor: 'not-allowed',
      opacity: 0.7
    },

    '& option': {
      'background-color': 'var(--background)',
      color: 'var(--foreground)',
      padding: '0.5rem'
    }
  },

  button: {
    padding: '0.75rem 1.5rem',
    fontSize: '1rem',
    fontWeight: '500',
    borderRadius: '6px',
    border: 'none',
    backgroundColor: 'var(--primary)',
    color: 'black',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
    '&:hover': {
      backgroundColor: 'var(--primary-dark)'
    },
    '&:focus': {
      outline: 'none',
      boxShadow: '0 0 0 2px var(--primary-light)'
    },
    '&:disabled': {
      backgroundColor: 'var(--muted)',
      cursor: 'not-allowed'
    },
    '&[data-loading="true"]': {
      opacity: 0.7,
      cursor: 'wait'
    },
    '&:focus-visible': {
      outline: '2px solid var(--primary)',
      outlineOffset: '2px'
    }
  },

  checkboxGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem 0',
    border: 'none !important',
    backgroundColor: 'transparent !important',
    boxShadow: 'none !important'
  },

  checkbox: {
    appearance: 'none',
    width: '1.25rem',
    height: '1.25rem',
    'border-radius': '4px',
    border: '2px solid var(--border)',
    'background-color': 'var(--background)',
    cursor: 'pointer',
    position: 'relative',
    transition: 'all 0.2s ease',
    '&:checked': {
      'background-color': 'var(--primary)',
      'border-color': 'var(--primary)',
      '&::after': {
        content: '""',
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%) rotate(45deg)',
        width: '0.3rem',
        height: '0.6rem',
        border: 'solid white',
        'border-width': '0 2px 2px 0'
      }
    },
    '&:hover': {
      'border-color': 'var(--primary-light)'
    },
    '&:focus': {
      outline: 'none',
      'box-shadow': '0 0 0 3px var(--primary-light)'
    }
  },

  radioGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    padding: '1rem',
    border: '2px solid var(--border)',
    borderRadius: '6px',
    backgroundColor: 'var(--background)',
    marginBottom: '1rem',
    width: '100%',
    '&:hover': {
      borderColor: 'var(--primary-light)'
    }
  },

  radioOptions: {
    display: 'flex',
    alignItems: 'center',
    gap: '2rem',
    marginTop: '0.25rem',
    width: '100%'
  },

  radioWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    cursor: 'pointer',
    padding: '0.25rem',
    border: 'none',
    backgroundColor: 'transparent'
  },

  radio: {
    appearance: 'none',
    width: '1.25rem',
    height: '1.25rem',
    borderRadius: '50%',
    border: '2px solid var(--border)',
    backgroundColor: 'var(--background)',
    cursor: 'pointer',
    position: 'relative',
    transition: 'all 0.2s ease',
    margin: 0,
    display: 'inline-block',
    '&:checked': {
      borderColor: 'var(--primary)',
      '&::after': {
        content: '""',
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '0.625rem',
        height: '0.625rem',
        borderRadius: '50%',
        backgroundColor: 'var(--primary)'
      }
    },
    '&:hover': {
      borderColor: 'var(--primary-light)'
    },
    '&:focus': {
      outline: 'none',
      boxShadow: '0 0 0 3px var(--primary-light)'
    }
  },

  radioLabel: {
    fontSize: '0.875rem',
    color: 'var(--foreground)',
    userSelect: 'none',
    marginLeft: '0.25rem'
  },

  error: {
    color: 'var(--destructive)',
    fontSize: '0.875rem',
    marginTop: '0.25rem'
  },

  loadingSpinner: {
    width: '1em',
    height: '1em',
    border: '2px solid transparent',
    borderTopColor: 'currentColor',
    borderRightColor: 'currentColor',
    borderRadius: '50%',
    animation: 'spin 0.6s linear infinite'
  }
}
