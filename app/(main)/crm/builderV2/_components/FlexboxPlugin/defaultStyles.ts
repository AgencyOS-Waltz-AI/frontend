// Default styles
export const sectionStyle = {
  display: 'flex',
  'flex-direction': 'row',
  'justify-content': 'flex-start',
  'align-items': 'stretch' /* Ensures parent takes height of tallest child */,
  width: '100%',
  'min-height': '150px' /* Default height */,
  height: 'auto' /* Allow growing when content increases */,
  padding: '5px',
  margin: '0 auto 10px auto',
  'box-sizing': 'border-box'
}

export const cellStyle = {
  display: 'flex',
  'flex-direction': 'column',
  'justify-content': 'center',
  'align-items': 'center',
  padding: '0',
  margin: '0',
  'box-sizing': 'border-box',
  overflow: 'hidden' /* Prevent content from breaking layout */,
  'overflow-wrap': 'break-word' /* Prevents breaking layout */,
  'text-overflow': 'ellipsis'
}

export const cell100Style = {
  ...cellStyle,
  flex: '0 0 100%',
  'max-width': '100%'
}

export const cell50Style = {
  ...cellStyle,
  flex: '0 0 50%',
  'max-width': '50%'
}

export const cell33Style = {
  ...cellStyle,
  flex: '0 0 33.3333%',
  'max-width': '33.3333%'
}

export const cell30Style = {
  ...cellStyle,
  flex: '0 0 30%',
  'max-width': '30%'
}

export const cell70Style = {
  ...cellStyle,
  flex: '0 0 70%',
  'max-width': '70%'
}

/* @media (max-width: 768px) {
  .flex-section {
    flex-direction: column;

  }

  .flex-col {
    flex: 1 1 auto !important;
    width: 100% !important;
    margin: 5px 0;
  }
} */
