import { simpleTemplate } from './features'
import { simpleTemplateDark } from './featuresDark'
import { SaasTemplate } from './Saas'
import { SaasTemplateDark } from './saasDark'
import { websiteTemplate } from '../blocks/whoopgo/templates/whoopgo'
import { partnerTemplate } from '../blocks/whoopgo/templates/partners'
import { howtoworkTemplate } from '../blocks/whoopgo/templates/howtowork'
import { searchTemplate } from '../blocks/whoopgo/templates/whoopserach'
import { getCurrentUser } from '@/app/(main)/agency/(auth)/actions'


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
  },
  websiteTemplate,
  partnerTemplate,
  howtoworkTemplate
]

export const getTemplatesWithSearch = async () => {
  const currentUser = await getCurrentUser()
  const isUser = currentUser.success && currentUser.data?.email === 'denis@waltz-ai.com'  
  if (isUser) {
    return [...templates, searchTemplate]
  }
  
  return templates
}