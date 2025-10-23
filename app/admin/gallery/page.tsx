'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase/client'
import { GalleryImage } from '@/types/database.types'
import styles from './gallery.module.css'

export default function AdminGallery() {
  const router = useRouter()
  const [images, setImages] = useState<GalleryImage[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list')

  useEffect(() => {
    checkUser()
    fetchImages()
  }, [])

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/admin')
      return
    }
    setUser(user)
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

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)

    try {
      // 파일 이름 생성 (타임스탬프 + 랜덤)
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
      const filePath = `gallery/${fileName}`

      // Supabase Storage에 업로드
      const { error: uploadError } = await supabase.storage
        .from('gallery')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      // 공개 URL 가져오기
      const { data: { publicUrl } } = supabase.storage
        .from('gallery')
        .getPublicUrl(filePath)

      // 데이터베이스에 저장
      const { error: dbError } = await supabase
        .from('gallery_images')
        .insert({
          title: file.name,
          image_url: publicUrl,
          storage_path: filePath,
          display_order: images.length,
        })

      if (dbError) throw dbError

      alert('이미지가 성공적으로 업로드되었습니다!')
      fetchImages()
    } catch (error: any) {
      console.error('Error uploading image:', error)
      alert(`업로드 실패: ${error.message}`)
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (image: GalleryImage) => {
    if (!confirm('이미지를 삭제하시겠습니까?')) return

    try {
      // Storage에서 삭제
      const { error: storageError } = await supabase.storage
        .from('gallery')
        .remove([image.storage_path])

      if (storageError) throw storageError

      // 데이터베이스에서 삭제
      const { error: dbError } = await supabase
        .from('gallery_images')
        .delete()
        .eq('id', image.id)

      if (dbError) throw dbError

      alert('이미지가 삭제되었습니다.')
      fetchImages()
    } catch (error: any) {
      console.error('Error deleting image:', error)
      alert(`삭제 실패: ${error.message}`)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/admin')
  }

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>로딩 중...</div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>갤러리 관리</h1>
          <p>활동 갤러리 이미지를 추가하거나 삭제할 수 있습니다.</p>
        </div>
        <div className={styles.headerActions}>
          <a href="/" className={styles.homeBtn}>
            홈으로
          </a>
          <button onClick={handleLogout} className={styles.logoutBtn}>
            로그아웃
          </button>
        </div>
      </div>

      <div className={styles.uploadSection}>
        <div className={styles.uploadActions}>
          <label htmlFor="file-upload" className={styles.uploadBtn}>
            {uploading ? '업로드 중...' : '+ 이미지 추가'}
          </label>
          <input
            id="file-upload"
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            disabled={uploading}
            style={{ display: 'none' }}
          />
        </div>
        <div className={styles.viewToggle}>
          <button
            className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.active : ''}`}
            onClick={() => setViewMode('grid')}
            title="그리드 뷰"
          >
            ⊞
          </button>
          <button
            className={`${styles.viewBtn} ${viewMode === 'list' ? styles.active : ''}`}
            onClick={() => setViewMode('list')}
            title="리스트 뷰"
          >
            ☰
          </button>
        </div>
      </div>

      <div className={`${styles.gallery} ${viewMode === 'list' ? styles.listView : styles.gridView}`}>
        {images.length === 0 ? (
          <div className={styles.empty}>
            <p>아직 업로드된 이미지가 없습니다.</p>
            <p>이미지를 추가해주세요.</p>
          </div>
        ) : viewMode === 'grid' ? (
          images.map((image) => (
            <div key={image.id} className={styles.imageCard}>
              <img src={image.image_url} alt={image.title} />
              <div className={styles.imageOverlay}>
                <p className={styles.imageTitle}>{image.title}</p>
                <button
                  onClick={() => handleDelete(image)}
                  className={styles.deleteBtn}
                >
                  🗑️ 삭제
                </button>
              </div>
            </div>
          ))
        ) : (
          images.map((image, index) => (
            <div key={image.id} className={styles.listItem}>
              <div className={styles.listItemNumber}>{index + 1}</div>
              <div className={styles.listItemThumbnail}>
                <img src={image.image_url} alt={image.title} />
              </div>
              <div className={styles.listItemInfo}>
                <h3>{image.title}</h3>
                <p className={styles.listItemDate}>
                  업로드: {new Date(image.created_at).toLocaleDateString('ko-KR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
                <p className={styles.listItemOrder}>표시 순서: {image.display_order + 1}</p>
              </div>
              <div className={styles.listItemActions}>
                <button
                  onClick={() => handleDelete(image)}
                  className={styles.listDeleteBtn}
                >
                  🗑️ 삭제
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

