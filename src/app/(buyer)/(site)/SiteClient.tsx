'use client'

import dynamic from 'next/dynamic'
import { motion, Variants } from 'framer-motion'
import { useSearchParams, useRouter } from 'next/navigation'
import { useLandingPageData } from '@/app/(buyer)/(site)/(hooks)/useLandingPageDataHook'
import HeroSection from '@/unused/herosection'
import PopularProperties from '@/components/buyer/LandingPage/PopularProperties/PopularProperties'
import ExploreProperties from '@/components/buyer/LandingPage/ExploreProperties/ExploreProperties'
import WhyChooseUs from '@/components/buyer/LandingPage/WhyChooseUs/WhyChooseUs'
import Button from '@/components/ui/CustomComponent/Button/Button'
import { useTranslations } from 'next-intl'

import Link from 'next/link'
import {
  HardHat,
  Building2,
  Paintbrush,
  Wrench,
  Scale,
  Ruler,
} from 'lucide-react'

const AdsSlider = dynamic(() => import('@/components/buyer/LandingPage/AdsSlider/AdsSlider'), { ssr: false })
const Testimonials = dynamic(() => import('@/components/buyer/LandingPage/Testimonials/Testimonials'), { ssr: false })
const PropertyVideos = dynamic(() => import('@/components/buyer/LandingPage/PropertyVideos/PropertyVideos'), { ssr: false })
const AppPromo = dynamic(() => import('@/components/buyer/LandingPage/AppPromo/AppPromo'), { ssr: false })

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

const popularServices = [
  { name: 'Civil Engineers', icon: HardHat, description: 'Professional civil engineering services' },
  { name: 'Architects', icon: Ruler, description: 'Creative home and building designs' },
  { name: 'Building Contractors', icon: Building2, description: 'Trusted construction professionals' },
  { name: 'Interior Designers', icon: Paintbrush, description: 'Beautiful interior design solutions' },
  { name: 'Electrical & Plumbing', icon: Wrench, description: 'Reliable electrical and plumbing services' },
  { name: 'Legal Services', icon: Scale, description: 'Property documentation and legal support' },
]

export default function SitePage() {
  const t = useTranslations()
  const searchParams = useSearchParams()
  const district = searchParams?.get('district')
  const router = useRouter()
  const {
    data,
    allStats,
    featuredAds,
    featuredAdsTotal,
    propertiesData,
    propertiesTotal,
    propertyCategories,
    testimonialsData,
    districtSummaryData,
    error,
    isLoading,
    mutate,
  } = useLandingPageData({
    ads_limit: 6,
    properties_limit: 12,
    reviews_limit: 5,
    districts_limit: 4,
    enabled: true,
  })

  return (
    <main className="flex flex-col gap-0">
      <motion.div variants={sectionVariants} initial="hidden" animate="visible">
        <HeroSection propertyCategories={propertyCategories} error={error} isLoading={isLoading} mutate={mutate} allStats={allStats} />
      </motion.div>

      <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <AdsSlider featuredAds={featuredAds} featuredAdsTotal={featuredAdsTotal} error={error} isLoading={isLoading} mutate={mutate} />
      </motion.div>

      {/* <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <PopularProperties
          district={district || undefined}
          packageType={district ? 'PLATINUM' : undefined}
          propertiesData={propertiesData}
          propertiesTotal={propertiesTotal}
          error={error}
          isLoading={isLoading}
          mutate={mutate}
        />
      </motion.div> */}

      {/* Our Popular Services */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="py-14 sm:py-16 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Popular Properties + Popular Services */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(240px,0.55fr)] gap-6 items-start">
            <motion.div
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="min-w-0"
            >
              <PopularProperties
                district={district || undefined}
                packageType={district ? 'PLATINUM' : undefined}
                propertiesData={propertiesData}
                propertiesTotal={propertiesTotal}
                error={error}
                isLoading={isLoading}
                mutate={mutate}
              />
            </motion.div>

            <motion.section
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="min-w-0 py-10 lg:py-16 bg-gray-50"
            >
              <div className="px-4 sm:px-6">
                <div className="mb-6">
                  <h4 className="text-[17px] font-bold text-black whitespace-nowrap">
                    Our Popular Service Providers
                  </h4>
                  <p className="text-[15px] font-normal text-gray-600 mt-2">
                    Property-related services to help you with your property needs.
                  </p>
                  <Link
                    href="/ads-list"
                    className="inline-block mt-3 text-[#8B5E00] font-semibold hover:text-[#2a1407] transition"
                  >
                    View All Services →
                  </Link>
                </div>


                <div className="h-[1220px] w-[180px] overflow-hidden">
                  <motion.div
                    className="flex flex-col gap-4"
                    initial={{ y: '0%' }}
                    animate={{ y: '-50%' }}
                    transition={{
                      duration: 25,
                      ease: 'linear',
                      repeat: Infinity,
                      repeatType: 'loop',
                    }}
                  >
                    {[...popularServices, ...popularServices].map((service, index) => {
                      const Icon = service.icon

                      return (
                        <Link
                          key={`${service.name}-${index}`}
                          href="/ads-list"
                          className="group shrink-0 w-full max-w-[250px] mx-auto bg-white border border-gray-200 rounded-xl px-3 py-2 hover:border-yellow-400 hover:shadow-md transition-all duration-300"
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 shrink-0 rounded-md bg-yellow-50 flex items-center justify-center group-hover:bg-yellow-100 transition">
                              <Icon className="w-4 h-4 text-[#8B5E00]" />
                            </div>

                            <h3 className="text-[13px] font-semibold text-[#2a1407] leading-4">
                              {service.name}
                            </h3>
                          </div>
                        </Link>
                      )
                    })}
                  </motion.div>
                </div>

              </div>
            </motion.section>
          </div>


        </div>
      </motion.section>

      <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <ExploreProperties districtSummaryData={districtSummaryData} error={error} isLoading={isLoading} mutate={mutate} />
      </motion.div>

      <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <Testimonials testimonialsData={testimonialsData} error={error} isLoading={isLoading} mutate={mutate} />
      </motion.div>

      <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <WhyChooseUs />
      </motion.div>

      <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <PropertyVideos />
      </motion.div>

      <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <AppPromo />
      </motion.div>

      {/* Call to Action Section at Bottom */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative py-16 sm:py-20 overflow-hidden bg-gradient-to-br from-yellow-50 via-white to-yellow-100"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-100/25 via-yellow-50/12 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2a1407] mb-4"
          >
            {t('HeroCallToAction.title')}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg sm:text-xl text-gray-600 mb-8"
          >
            {t('HeroCallToAction.description')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Button
              type="button"
              onClick={() => router.push('/properties-list')}
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-[#2a1407] px-8 py-4 rounded-lg font-bold text-lg hover:from-yellow-500 hover:to-yellow-600 transition shadow-xl hover:shadow-2xl"
            >
              {t('HeroCallToAction.button') || 'Start Searching →'}
            </Button>
          </motion.div>
        </div>
      </motion.section>
    </main>
  )
}
