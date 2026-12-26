
'use client'

import Button from '@/components/ui/CustomComponent/Button/Button'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

interface FavoriteButtonProps {
  propertyId: string
  isUserFavorited?: boolean
  onToggleFavorite: (propertyId: string) => void
  size?: number
  favoriteCount?: number
}

export function FavoriteButton({
  propertyId,
  isUserFavorited = false,
  onToggleFavorite,
  size = 18,
  favoriteCount = 0,
}: FavoriteButtonProps) {
  return (
    <motion.div
      title="Favourite"
      aria-label="Favourite"
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.15 }}
    >
      <Button
        type="button"
        title="Favourite"
        aria-label="Favourite"
        aria-pressed={isUserFavorited}
        onClick={() => onToggleFavorite(propertyId)}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white p-0 text-[#291707] shadow-sm transition hover:bg-gray-100"
      >
        <motion.span
          title="Favourite"
          animate={{
            scale: isUserFavorited ? 1.15 : 1,
            rotate: isUserFavorited ? 8 : 0,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 14 }}
        >
          <Heart
            size={size}
            className={isUserFavorited ? 'text-rose-600 fill-rose-600' : 'text-rose-600'}
          />
        </motion.span>
      </Button>
    </motion.div>
  )
}

export default FavoriteButton
