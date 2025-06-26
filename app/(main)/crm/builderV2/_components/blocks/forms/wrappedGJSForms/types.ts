type CSSProperties = {
    [key: string]: string | number | CSSProperties | undefined
  }
  
  export interface FormStyles {
    form: CSSProperties
    formGroup: CSSProperties
    label: CSSProperties
    input: CSSProperties
    textarea: CSSProperties
    select: CSSProperties & {
      backgroundImage?: string
    }
    button: CSSProperties
    checkboxGroup: CSSProperties
    checkbox: CSSProperties
    radioGroup: CSSProperties
    radioOptions: CSSProperties
    radioWrapper: CSSProperties
    radio: CSSProperties
    radioLabel: CSSProperties
    error: CSSProperties
    loadingSpinner: CSSProperties
  }
  