import { simpleTemplate } from './features'
import { simpleTemplateDark } from './featuresDark'
import { SaasTemplate } from './Saas'
import { SaasTemplateDark } from './saasDark'

const hiddenDarkTemplate = {
  type: 'hidden-functionality',
  style: 'display: none;'
}

export const templates = [
  simpleTemplate,
  {
    ...simpleTemplateDark,
    attributes: {
      ...simpleTemplateDark.attributes,
      ...hiddenDarkTemplate
    }
  },
  SaasTemplate,
  {
    ...SaasTemplateDark,
    attributes: {
      ...SaasTemplateDark.attributes,
      ...hiddenDarkTemplate
    }
  }
]
