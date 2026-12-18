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

      <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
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

            {/* Our Popular Services */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="py-14 sm:py-16 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#2a1407]">
                Our Popular Services
              </h2>
              <p className="text-gray-600 mt-2">
                Find trusted professionals for all your property needs.
              </p>
            </div>

            <Link
              href="/ads-list"
              className="text-[#8B5E00] font-semibold hover:text-[#2a1407] transition"
            >
              View All Services →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {popularServices.map((service) => {
              const Icon = service.icon

              return (
                <Link
                  key={service.name}
                  href="/ads-list"
                  className="group bg-white border border-gray-200 rounded-xl p-6 hover:border-yellow-400 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-yellow-50 flex items-center justify-center mb-4 group-hover:bg-yellow-100 transition">
                    <Icon className="w-6 h-6 text-[#8B5E00]" />
                  </div>

                  <h3 className="text-lg font-bold text-[#2a1407] mb-2">
                    {service.name}
                  </h3>

                  <p className="text-sm text-gray-600">
                    {service.description}
                  </p>

                  <span className="inline-block mt-4 text-sm font-semibold text-[#8B5E00] group-hover:translate-x-1 transition-transform">
                    Explore Services →
                  </span>
                </Link>
              )
            })}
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
