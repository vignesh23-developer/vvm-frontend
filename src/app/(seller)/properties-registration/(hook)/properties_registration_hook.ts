import { ResponseDTO } from '@/components/dto/response_dto'
// import { PropertyCategory } from '@/hooks/CustomHooks/usePropertyCategories'
// import { appEnpoints } from '@/services/endpoints'
import { getMethod } from '@/services/service'
import { data } from 'framer-motion/client'
import useSWR, { KeyedMutator } from 'swr'
import { GetAllPropertyCategoryFeatureMappingDTO } from '../(dto)/properties_registration_dto'
import { appEndpoints } from '@/services/endpoints'
import { PropertyCategory } from '@/app/(seller)/properties-registration/(dto)/properties_registration_dto'
import { DEFAULT_PROPERTY_FEATURE_MAPPINGS } from './defaultPropertyMappings'

const fetcher = async (endpoints: string) => {
  const result = await getMethod(endpoints)
  return result
}
const LIMIT = 0
const PAGE = 1

// Verified backend-supported property categories used as fallback when local DB has no seeded categories.
const DEFAULT_PROPERTY_CATEGORIES: Array<PropertyCategory> = [
  {
    id: 'f058a5f0-5279-4465-bf9f-4ff4b6c6f9b7',
    name: 'House',
    description: 'Individual House / Villa / Bungalow / Flats',
    icon: 'Home',
    parent_id: null,
    is_active: true,
    created_at: new Date('2025-12-18T06:38:31.250Z'),
    updated_at: new Date('2025-12-18T06:38:31.250Z'),
  },
  {
    id: 'a60776b0-7cf3-4fee-bc28-b5f6bc7a0695',
    name: 'Plot',
    description: 'Residential Plot / Commercial Plot',
    icon: 'MapPin',
    parent_id: null,
    is_active: true,
    created_at: new Date('2025-12-18T06:38:31.250Z'),
    updated_at: new Date('2025-12-18T06:38:31.250Z'),
  },
  {
    id: '13a8986c-068d-4952-aa0a-29c9c746aa2c',
    name: 'Layout',
    description: 'Multiple Plots / Project Sites',
    icon: 'Building',
    parent_id: null,
    is_active: true,
    created_at: new Date('2025-12-18T06:38:31.250Z'),
    updated_at: new Date('2025-12-18T06:38:31.250Z'),
  },
  {
    id: '6366ebcb-5446-4e6a-a3d2-c4541c8e8882',
    name: 'Agri Land',
    description: 'Pure Agriculture Land',
    icon: 'Leaf',
    parent_id: null,
    is_active: true,
    created_at: new Date('2025-12-18T06:38:31.250Z'),
    updated_at: new Date('2025-12-18T06:38:31.250Z'),
  },
  {
    id: 'bac0760a-c1c0-4c41-a70d-a079dd1661b5',
    name: 'Farm Land',
    description: 'Farm House + Agricultural Use',
    icon: 'Sprout',
    parent_id: null,
    is_active: true,
    created_at: new Date('2025-12-18T06:38:31.250Z'),
    updated_at: new Date('2025-12-18T06:38:31.250Z'),
  },
  {
    id: '1a91f559-98de-47b7-9aaa-30d480622301',
    name: 'Commercial land',
    description: 'Commercial properties for stores',
    icon: 'Landmark',
    parent_id: null,
    is_active: true,
    created_at: new Date('2026-01-06T04:58:09.773Z'),
    updated_at: new Date('2026-01-06T04:58:49.217Z'),
  },
]

export type PropertyCategoryFeatureMappingResponse = Omit<ResponseDTO, 'data'> & {
  data: GetAllPropertyCategoryFeatureMappingDTO
}

export default function useLandRegistration() {
  const {
    data: propertyCategoryFetchVal,
    error: propertyCategoryFetchErr,
    isLoading: propertyCategoryFetchLoader,
    mutate: propertyCategoryRefresh,
  } = useSWR<ResponseDTO>(`${appEndpoints.getAllPropertyCategories}?activeOnly=true&limit=${LIMIT}&page=${PAGE}`, fetcher)

  const apiCategories: Array<PropertyCategory> | undefined = Array.isArray(propertyCategoryFetchVal?.data)
    ? propertyCategoryFetchVal.data
    : propertyCategoryFetchVal?.data?.data

  const propertyCategoryResult: Array<PropertyCategory> =
    apiCategories && apiCategories.length > 0
      ? apiCategories
      : propertyCategoryFetchVal && !propertyCategoryFetchVal.error
        ? DEFAULT_PROPERTY_CATEGORIES
        : (apiCategories as Array<PropertyCategory>)

  async function onGetPropertyCategoryFeatureMapping(id: string): Promise<PropertyCategoryFeatureMappingResponse> {
    const result: ResponseDTO<GetAllPropertyCategoryFeatureMappingDTO> = await getMethod(appEndpoints?.getPropertyCategoryFeatureMappingByID(id))

    const apiMappings = result?.data?.mappings
    if ((!result?.error && Array.isArray(apiMappings) && apiMappings.length > 0) || !DEFAULT_PROPERTY_FEATURE_MAPPINGS[id]) {
      return result as PropertyCategoryFeatureMappingResponse
    }

    return new ResponseDTO({
      error: false,
      data: DEFAULT_PROPERTY_FEATURE_MAPPINGS[id],
      message: '',
      status: '200',
    }) as PropertyCategoryFeatureMappingResponse
  }

  return {
    propertyCategoryData: propertyCategoryResult,
    propertyCategoryFetchLoader,
    propertyCategoryFetchErr,
    propertyCategoryRefresh,
    onGetPropertyCategoryFeatureMapping,
  }
}
