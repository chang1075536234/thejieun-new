'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { GalleryImage } from '@/types/database.types'
import styles from './Gallery.module.css'

export default function Gallery() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [images, setImages] = useState<GalleryImage[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchImages()
  }, [])

  const fetchImages = async () => {
    try {
      const { data, error } = await supabase
        .from('gallery_images')
        .select('*')
        .order('display_order', { ascending: true })

      if (error) throw error
      setImages(data || [])
    } catch (error) {
      console.error('Error fetching images:', error)
    } finally {
      setLoading(false)
    }
  }

  const nextImage = () => {
    if (currentSlide < Math.max(0, images.length - 3)) {
      setCurrentSlide(currentSlide + 1)
    }
  }

  const prevImage = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  const translateX = images.length > 0 ? -currentSlide * (100 / 3) : 0

  if (loading) {
    return (
      <section id="gallery" className={styles.section}>
        <div className={styles.galleryHeader}>
          <h2>활동 갤러리</h2>
        </div>
        <div style={{ textAlign: 'center', padding: '3rem', color: '#999' }}>
          로딩 중...
        </div>
      </section>
    )
  }

  return (
    <section id="gallery" className={styles.section}>
      <div className={styles.galleryHeader}>
        <h2>활동 갤러리</h2>
      </div>

      {images.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#999' }}>
          아직 등록된 활동 사진이 없습니다.
        </div>
      ) : (
        <div className={styles.galleryContainer}>
          <button
            className={styles.galleryNav + ' ' + styles.galleryPrev}
            onClick={prevImage}
            disabled={currentSlide === 0}
            style={{ opacity: currentSlide === 0 ? 0.3 : 1 }}
          >
            ‹
          </button>
          <div
            className={styles.gallerySlider}
            style={{ transform: `translateX(${translateX}%)` }}
          >
            {images.map((image) => (
              <div key={image.id} className={styles.galleryItem}>
                <img src={image.image_url} alt={image.title} />
              </div>
            ))}
          </div>
          <button
            className={styles.galleryNav + ' ' + styles.galleryNext}
            onClick={nextImage}
            disabled={currentSlide >= Math.max(0, images.length - 3)}
            style={{
              opacity: currentSlide >= Math.max(0, images.length - 3) ? 0.3 : 1,
            }}
          >
            ›
          </button>
        </div>
      )}
    </section>
  )
}
