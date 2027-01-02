'use client'

import { FormikProps } from 'formik'
import { AdsCreationFormValues } from '../page'
import FormikTextField from '@/components/ui/Formik/FormikTextField/FormikTextField'
import {
  useAdsCategories,
  type AdsCategoryDto,
} from '../(hooks)/useAdsCategories'

interface Step1BasicDetailsProps {
  formik: FormikProps<AdsCreationFormValues>
}

export default function Step1BasicDetails({ formik }: Step1BasicDetailsProps) {
  const { values, errors, touched, handleChange, setFieldValue } = formik
  const { categories, isLoading: categoriesLoading } = useAdsCategories()

  const typedCategories: AdsCategoryDto[] = categories ?? []

  const statusOptions = ['AVAILABLE', 'SOLD', 'PENDING']

  return (
    <div className="w-full mt-8 p-6 bg-white shadow-md rounded-xl border border-gray-200 max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Basic Details</h2>
        <p className="text-gray-600 text-sm mt-1">Fill in the basic information about your ad</p>
      </div>

      <div className="space-y-6">
        {/* Title */}
        <div>
          <FormikTextField isrequired type="text" placeholder="e.g., iPhone 14 Pro Max" label="Title" name="title" />
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-semibold text-gray-700">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            placeholder="Describe your item in detail..."
            value={values.description}
            onChange={handleChange}
            rows={4}
            maxLength={500}
            aria-invalid={!!(errors.description && touched.description)}
            className={`mt-2 w-full px-4 py-3 border rounded-lg shadow-sm resize-none focus:ring-2 focus:ring-[#2a1407] focus:outline-none
              ${errors.description && touched.description ? 'border-red-300 bg-red-50' : 'border-gray-300'}`}
          />
          {touched.description && errors.description && <p className="text-red-600 text-xs mt-1">{errors.description}</p>}
          <div className="text-xs text-gray-500 mt-1">{values.description.length}/500 characters</div>
        </div>

        {/* Category Dropdown */}
        <div>
          <label className="block text-sm font-semibold text-gray-700">
            Category <span className="text-red-500">*</span>
          </label>

          {categoriesLoading ? (
            <div className="mt-3 flex items-center justify-center p-8">
              <div className="h-6 w-6 animate-spin rounded-full border-b-2 border-[#2a1407]" />
              <span className="ml-2 text-sm text-gray-500">
                Loading categories...
              </span>
            </div>
          ) : (
            <>
              <select
                name="category_id"
                value={values.category_id || ''}
                onChange={e => {
                  const selectedId = e.target.value
                  setFieldValue('category_id', selectedId)

                  const selectedCategory = typedCategories.find(
                    category => category.id === selectedId
                  )

                  if (
                    selectedCategory?.name?.trim().toLowerCase() !== 'other'
                  ) {
                    setFieldValue('other_category', '')
                  }
                }}
                className="mt-2 w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-[#2a1407] focus:outline-none"
              >
                <option value="">Select a category</option>

                {typedCategories
                  .filter(
                    category =>
                      (category.isActive ?? true) !== false
                  )
                  .sort(
                    (a, b) =>
                      (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
                  )
                  .map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
              </select>

              {touched.category_id && errors.category_id && (
                <p className="text-red-600 text-xs mt-1">
                  {errors.category_id}
                </p>
              )}

              {/* Custom Category Input */}
              {typedCategories.some(
                category =>
                  category.id === values.category_id &&
                  category.name?.trim().toLowerCase() === 'other'
              ) && (
                  <div className="mt-4">
                    <label
                      htmlFor="other_category"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Enter Your Category <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="other_category"
                      name="other_category"
                      type="text"
                      maxLength={200}
                      value={values.other_category || ''}
                      onChange={handleChange}
                      placeholder="Enter your category"
                      className="mt-2 w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-[#2a1407] focus:outline-none"
                    />

                    {touched.other_category && errors.other_category && (
                      <p className="text-red-600 text-xs mt-1">
                        {errors.other_category}
                      </p>
                    )}
                  </div>
                )}
            </>
          )}
        </div>

        {/* Status */}
        {/* <div>
          <label className="block text-sm font-semibold text-gray-700">Status</label>
          <select
            name="status"
            value={values.status}
            onChange={handleChange}
            className="mt-2 w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-[#2a1407] focus:outline-none"
          >
            {statusOptions.map(status => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div> */}

        {/* Toggle Switches */}
        {/* <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <label htmlFor="is_negotiable" className="text-sm font-medium text-gray-700">
              Price is negotiable
            </label>
            <button
              type="button"
              onClick={() => setFieldValue('is_negotiable', !values.is_negotiable)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#2a1407] focus:ring-offset-2 ${values.is_negotiable ? 'bg-[#2a1407]' : 'bg-gray-200'
                }`}
              aria-pressed={values.is_negotiable}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${values.is_negotiable ? 'translate-x-6' : 'translate-x-1'
                  }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <label htmlFor="is_published" className="text-sm font-medium text-gray-700">
              Publish immediately
            </label>
            <button
              type="button"
              onClick={() => setFieldValue('is_published', !values.is_published)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#2a1407] focus:ring-offset-2 ${values.is_published ? 'bg-[#2a1407]' : 'bg-gray-200'
                }`}
              aria-pressed={values.is_published}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${values.is_published ? 'translate-x-6' : 'translate-x-1'
                  }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <label htmlFor="is_boosted" className="text-sm font-medium text-gray-700">
              Boost this ad (Premium feature)
            </label>
            <button
              type="button"
              onClick={() => setFieldValue('is_boosted', !values.is_boosted)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#2a1407] focus:ring-offset-2 ${values.is_boosted ? 'bg-[#2a1407]' : 'bg-gray-200'
                }`}
              aria-pressed={values.is_boosted}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${values.is_boosted ? 'translate-x-6' : 'translate-x-1'
                  }`}
              />
            </button>
          </div>
        </div> */}

      </div>
    </div>
  )
}
