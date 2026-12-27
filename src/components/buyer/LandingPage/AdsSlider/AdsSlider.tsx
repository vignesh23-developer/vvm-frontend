
'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

import { useRouter } from 'next/navigation'
import SwiperWrapper from '../../../ui/CustomComponent/Slider/SwipperSlider'
import { useAuth } from '@/hooks/AuthContext/AuthContextProvider'
import { useLoginModal } from '@/components/auth/LoginModalProvider'



interface AdsSliderProps {
  featuredAds: any[]
  featuredAdsTotal: number
  error: any
  isLoading: boolean
  mutate: () => void
}

// Skeleton Loader
const AdsSliderSkeleton = () => {
  return (
    <div className="py-10 bg-gradient-to-b from-yellow-50 via-white to-yellow-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map(item => (
            <div
              key={item}
              className="relative w-full aspect-[4/3] sm:aspect-[16/9] rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden bg-gradient-to-br from-yellow-100 via-yellow-50 to-white animate-pulse"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-100/80 via-yellow-50/60 to-white/80" />
              <div className="absolute bottom-6 left-6 space-y-2">
                <div className="h-8 w-48 bg-yellow-200/70 rounded-lg" />
                <div className="h-6 w-32 bg-yellow-100/80 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function AdsSlider({
  featuredAds,
  featuredAdsTotal,
  error: adsError,
  isLoading: adsLoading,
  mutate: adsMutate,
}: AdsSliderProps) {
  console.log('Total Ads from API:', featuredAds?.length)
  console.log('Ads Data:', featuredAds)
  const router = useRouter()
  const { token } = useAuth()
  const { openLoginModal } = useLoginModal()


  const handleAdClick = (adId: string | number) => {
    if (!adId) return

    const detailsPath = `/adsDetails/${adId}`

    if (!token) {
      openLoginModal({ next: detailsPath })
      return
    }

    router.push(detailsPath)
  }

  // Animation Variants
  const slideVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  }

  if (adsLoading) {
    return <AdsSliderSkeleton />
  }

  if (adsError) {
    console.error('Featured Ads API Error:', adsError)
    return null
  }

  if (!featuredAds || featuredAds.length === 0) {
    return null
  }

  return (
    <motion.section
      className="py-12 bg-gradient-to-b from-yellow-50 via-white to-yellow-50"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SwiperWrapper
          data={featuredAds}
          showPagination
          showNavigation
          autoplay
          slidesPerGroup={1}
          paginationGroupSize={4}
          slidesPerView={1}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 12 },
            640: { slidesPerView: 2, spaceBetween: 16 },
            768: { slidesPerView: 3, spaceBetween: 20 },
            1024: { slidesPerView: 4, spaceBetween: 20 },
          }}
          renderItem={(item: any) => {
            const imageUrl = item.images?.[0]?.url || '/ads-1.jpg'
            return (
              <motion.div
                role="button"
                tabIndex={0}
                onClick={() => handleAdClick(item.id)}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleAdClick(item.id)
                  }
                }}
                className="w-full overflow-hidden rounded-2xl bg-white shadow-lg group cursor-pointer focus:outline-none focus:ring-2 focus:ring-yellow-500/40"
                variants={slideVariants}
              >
                {/* Advertisement Image */}
                <div className="relative w-full aspect-[4/3] overflow-hidden">
                  <Image
                    src={imageUrl}
                    alt={item.title || 'Advertisement'}
                    fill
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>

                {/* Title Below Image */}
                <h3 className="px-3 py-3 text-sm font-semibold text-gray-900 leading-5 line-clamp-2">
                  {item.title}
                </h3>
              </motion.div>
            )

          }}
        />
      </div>
    </motion.section>
  )
}
