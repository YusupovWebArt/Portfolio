import type { Project } from '../components/projects/project-types'

// Static registry of all projects for seamless compatibility across Vite, Next.js, and Vitest
import proj_1 from '../components/projects/wordpress/911mg'
import proj_2 from '../components/projects/wordpress/adwoods-design '
import proj_3 from '../components/projects/wordpress/alldaymedicalcare'
import proj_4 from '../components/projects/wordpress/aristokrat'
import proj_5 from '../components/projects/wordpress/artdemes'
import proj_6 from '../components/projects/shopify/artezioeu'
import proj_7 from '../components/projects/wordpress/aws-for-ecommerce'
import proj_8 from '../components/projects/wordpress/aws-for-retail'
import proj_9 from '../components/projects/wordpress/aws-migration-services'
import proj_10 from '../components/projects/wordpress/aws-security-service'
import proj_11 from '../components/projects/wordpress/bemol'
import proj_12 from '../components/projects/wordpress/bezalel'
import proj_13 from '../components/projects/wordpress/buhl-de'
import proj_14 from '../components/projects/shopify/cartooniko'
import proj_15 from '../components/projects/wordpress/causetume'
import proj_16 from '../components/projects/wordpress/cloud-delivery-solution'
import proj_17 from '../components/projects/other-cms/elitehealthwarrior'
import proj_18 from '../components/projects/wordpress/exim-property'
import proj_19 from '../components/projects/wordpress/fluffy-ninja'
import proj_20 from '../components/projects/wordpress/front-desk-helpers'
import proj_21 from '../components/projects/nextjs/fullstack-ai-lab'
import proj_22 from '../components/projects/other-cms/healthlinespro'
import proj_23 from '../components/projects/wix/isal'
import proj_24 from '../components/projects/wordpress/it-magic'
import proj_25 from '../components/projects/javascript/js-vanilla-simple-todolist'
import proj_26 from '../components/projects/shopify/kidzely'
import proj_27 from '../components/projects/wordpress/kolosochok'
import proj_28 from '../components/projects/nextjs/laboralcv-espana'
import proj_29 from '../components/projects/wix/lashbouacademy'
import proj_30 from '../components/projects/wix/lashbousalon'
import proj_31 from '../components/projects/wordpress/lellex'
import proj_32 from '../components/projects/wordpress/leo-lardy'
import proj_33 from '../components/projects/shopify/lueiris'
import proj_34 from '../components/projects/wordpress/lunamebel'
import proj_35 from '../components/projects/wordpress/manitoulintimberframes'
import proj_36 from '../components/projects/static/mohavecosmeticsurgery'
import proj_37 from '../components/projects/wordpress/moskitnaya-setka'
import proj_38 from '../components/projects/static/nokyc'
import proj_39 from '../components/projects/wordpress/octobit'
import proj_40 from '../components/projects/wordpress/organic-bed'
import proj_41 from '../components/projects/wordpress/orozco-trucking'
import proj_42 from '../components/projects/other-cms/portagedental'
import proj_43 from '../components/projects/shopify/prezentify'
import proj_44 from '../components/projects/wordpress/psichologonline'
import proj_45 from '../components/projects/react/react-simple-calculator'
import proj_46 from '../components/projects/react/react-simple-cost-accounting'
import proj_47 from '../components/projects/react/react-simple-todo-list'
import proj_48 from '../components/projects/wordpress/rolenconstruction'
import proj_49 from '../components/projects/shopify/secondchancedecor'
import proj_50 from '../components/projects/wordpress/serzak-marketak'
import proj_51 from '../components/projects/javascript/simple-javascript-calculator'
import proj_52 from '../components/projects/javascript/simple-javascript-date-time'
import proj_53 from '../components/projects/javascript/simple-javascript-list-users'
import proj_54 from '../components/projects/javascript/simple-javascript-quiz'
import proj_55 from '../components/projects/javascript/simple-vanilla-calculator'
import proj_56 from '../components/projects/wordpress/sola-dental-spa'
import proj_57 from '../components/projects/other-cms/sportpit24'
import proj_58 from '../components/projects/wordpress/svkus'
import proj_59 from '../components/projects/wix/technicalsupport'
import proj_60 from '../components/projects/wordpress/telecommunication-solutions'
import proj_61 from '../components/projects/wordpress/telefontrainingskoffer'
import proj_62 from '../components/projects/wordpress/tubebeytu'
import proj_63 from '../components/projects/other-cms/umantravel'
import proj_64 from '../components/projects/nextjs/unitrition'
import proj_65 from '../components/projects/wordpress/vikamaster'
import proj_66 from '../components/projects/other-cms/vinenergo'
import proj_67 from '../components/projects/wordpress/vival'
import proj_68 from '../components/projects/static/webart-portfolio-website-v1'
import proj_69 from '../components/projects/static/webart-portfolio-website-v2'
import proj_70 from '../components/projects/react/webart-react-portfolio'
import proj_71 from '../components/projects/wordpress/website-integration-crm'
import proj_72 from '../components/projects/nextjs/yusupovartur-nextjs-portfolio'

export interface ProjectRegistryItem {
  slug: string
  project: Project
}

export const projectRegistry: ProjectRegistryItem[] = [
  { slug: '911mg', project: proj_1 },
  { slug: 'adwoods-design', project: proj_2 },
  { slug: 'alldaymedicalcare', project: proj_3 },
  { slug: 'aristokrat', project: proj_4 },
  { slug: 'artdemes', project: proj_5 },
  { slug: 'artezioeu', project: proj_6 },
  { slug: 'aws-for-ecommerce', project: proj_7 },
  { slug: 'aws-for-retail', project: proj_8 },
  { slug: 'aws-migration-services', project: proj_9 },
  { slug: 'aws-security-service', project: proj_10 },
  { slug: 'bemol', project: proj_11 },
  { slug: 'bezalel', project: proj_12 },
  { slug: 'buhl-de', project: proj_13 },
  { slug: 'cartooniko', project: proj_14 },
  { slug: 'causetume', project: proj_15 },
  { slug: 'cloud-delivery-solution', project: proj_16 },
  { slug: 'elitehealthwarrior', project: proj_17 },
  { slug: 'exim-property', project: proj_18 },
  { slug: 'fluffy-ninja', project: proj_19 },
  { slug: 'front-desk-helpers', project: proj_20 },
  { slug: 'fullstack-ai-lab', project: proj_21 },
  { slug: 'healthlinespro', project: proj_22 },
  { slug: 'isal', project: proj_23 },
  { slug: 'it-magic', project: proj_24 },
  { slug: 'js-vanilla-simple-todolist', project: proj_25 },
  { slug: 'kidzely', project: proj_26 },
  { slug: 'kolosochok', project: proj_27 },
  { slug: 'laboralcv-espana', project: proj_28 },
  { slug: 'lashbouacademy', project: proj_29 },
  { slug: 'lashbousalon', project: proj_30 },
  { slug: 'lellex', project: proj_31 },
  { slug: 'leo-lardy', project: proj_32 },
  { slug: 'lueiris', project: proj_33 },
  { slug: 'lunamebel', project: proj_34 },
  { slug: 'manitoulintimberframes', project: proj_35 },
  { slug: 'mohavecosmeticsurgery', project: proj_36 },
  { slug: 'moskitnaya-setka', project: proj_37 },
  { slug: 'nokyc', project: proj_38 },
  { slug: 'octobit', project: proj_39 },
  { slug: 'organic-bed', project: proj_40 },
  { slug: 'orozco-trucking', project: proj_41 },
  { slug: 'portagedental', project: proj_42 },
  { slug: 'prezentify', project: proj_43 },
  { slug: 'psichologonline', project: proj_44 },
  { slug: 'react-simple-calculator', project: proj_45 },
  { slug: 'react-simple-cost-accounting', project: proj_46 },
  { slug: 'react-simple-todo-list', project: proj_47 },
  { slug: 'rolenconstruction', project: proj_48 },
  { slug: 'secondchancedecor', project: proj_49 },
  { slug: 'serzak-marketak', project: proj_50 },
  { slug: 'simple-javascript-calculator', project: proj_51 },
  { slug: 'simple-javascript-date-time', project: proj_52 },
  { slug: 'simple-javascript-list-users', project: proj_53 },
  { slug: 'simple-javascript-quiz', project: proj_54 },
  { slug: 'simple-vanilla-calculator', project: proj_55 },
  { slug: 'sola-dental-spa', project: proj_56 },
  { slug: 'sportpit24', project: proj_57 },
  { slug: 'svkus', project: proj_58 },
  { slug: 'technicalsupport', project: proj_59 },
  { slug: 'telecommunication-solutions', project: proj_60 },
  { slug: 'telefontrainingskoffer', project: proj_61 },
  { slug: 'tubebeytu', project: proj_62 },
  { slug: 'umantravel', project: proj_63 },
  { slug: 'unitrition', project: proj_64 },
  { slug: 'vikamaster', project: proj_65 },
  { slug: 'vinenergo', project: proj_66 },
  { slug: 'vival', project: proj_67 },
  { slug: 'webart-portfolio-website-v1', project: proj_68 },
  { slug: 'webart-portfolio-website-v2', project: proj_69 },
  { slug: 'webart-react-portfolio', project: proj_70 },
  { slug: 'website-integration-crm', project: proj_71 },
  { slug: 'yusupovartur-nextjs-portfolio', project: proj_72 },
]

export const FEATURED_PRIORITY_ORDER: Record<number, number> = {
  29500: 1, // Next.js 16 & Hybrid RAG Portfolio Platform
  29000: 2, // Unitrition
  29200: 3, // LaboralCV España
  29100: 4, // Fullstack AI Lab
}

export function compareProjectPriority(a: Project, b: Project): number {
  const pA = FEATURED_PRIORITY_ORDER[a.id] ?? Number.MAX_SAFE_INTEGER
  const pB = FEATURED_PRIORITY_ORDER[b.id] ?? Number.MAX_SAFE_INTEGER
  if (pA !== pB) return pA - pB
  return b.id - a.id
}

export const allProjects: Project[] = projectRegistry
  .map((item) => item.project)
  .sort(compareProjectPriority)
