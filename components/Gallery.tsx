'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { GalleryImage } from '@/types/database.types'
import styles from './Gallery.module.css'
import Image from 'next/image'

export default function Gallery() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [images, setImages] = useState<GalleryImage[]>([])
  const [loading, setLoading] = useState(true)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    fetchImages()
    
    checkUser()

    // 인증 상태 변경 감지
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setIsLoggedIn(!!session)
    })

    return () => subscription.unsubscribe()
  }, [])

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    setIsLoggedIn(!!user)
  }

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
    // 3개씩 넘기기
    const maxSlide = Math.ceil(images.length / 3) - 1
    if (currentSlide < maxSlide) {
      setCurrentSlide(currentSlide + 1)
    }
  }

  const prevImage = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  // 3개씩 완전히 이동
  const translateX = -currentSlide * 100
  
  // 페이지 정보
  const totalPages = Math.ceil(images.length / 3)
  const hasNextPage = currentSlide < totalPages - 1
  const hasPrevPage = currentSlide > 0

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
        {isLoggedIn && (
          <a href="/admin/gallery" className={styles.addBtn}>+</a>
        )}
      </div>

      {images.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#999' }}>
          아직 등록된 활동 사진이 없습니다.
        </div>
      ) : (
        <div className={styles.galleryContainer}>
          {/* 이전 버튼: 2페이지 이상일 때만 표시 */}
          {hasPrevPage && (
            <button
              className={styles.galleryNav + ' ' + styles.galleryPrev}
              onClick={prevImage}
            >
              ‹
            </button>
          )}
          
          <div className={styles.galleryWrapper}>
            <div
              className={styles.gallerySlider}
              style={{ transform: `translateX(${translateX}%)` }}
            >
              {images.map((image) => (
                <div key={image.id} className={styles.galleryItem}>
                  <Image src={image.image_url} alt={image.title} width={300} height={300} priority />
                </div>
              ))}
            </div>
          </div>

          {/* 다음 버튼: 더 많은 이미지가 있을 때만 표시 */}
          {hasNextPage && (
            <button
              className={styles.galleryNav + ' ' + styles.galleryNext}
              onClick={nextImage}
            >
              ›
            </button>
          )}
        </div>
      )}
      
      {/* 페이지 인디케이터 */}
      {images.length > 3 && (
        <div className={styles.pageIndicator}>
          {currentSlide + 1} / {totalPages}
        </div>
      )}
    </section>
  )
}
