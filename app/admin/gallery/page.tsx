'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase/client'
import { GalleryImage } from '@/types/database.types'
import styles from './gallery.module.css'
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd'

export default function AdminGallery() {
  const router = useRouter()
  const [images, setImages] = useState<GalleryImage[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list')

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/admin')
        return
      }
      setUser(user)
    }

    checkUser()
    fetchImages()
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

      // 가장 큰 display_order 찾기
      const maxOrder = images.length > 0 
        ? Math.max(...images.map(img => img.display_order))
        : -1

      // 데이터베이스에 저장
      const { error: dbError } = await supabase
        .from('gallery_images')
        .insert({
          title: file.name,
          image_url: publicUrl,
          storage_path: filePath,
          display_order: maxOrder + 1,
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

      // 삭제 후 남은 이미지들의 display_order 재정렬
      await reorderImages()

      alert('이미지가 삭제되었습니다.')
      fetchImages()
    } catch (error: any) {
      console.error('Error deleting image:', error)
      alert(`삭제 실패: ${error.message}`)
    }
  }

  // 이미지 순서 재정렬
  const reorderImages = async () => {
    try {
      const { data: allImages, error: fetchError } = await supabase
        .from('gallery_images')
        .select('*')
        .order('display_order', { ascending: true })

      if (fetchError) throw fetchError

      // 각 이미지의 display_order를 0부터 순차적으로 업데이트
      for (let i = 0; i < allImages.length; i++) {
        if (allImages[i].display_order !== i) {
          await supabase
            .from('gallery_images')
            .update({ display_order: i })
            .eq('id', allImages[i].id)
        }
      }
    } catch (error) {
      console.error('Error reordering images:', error)
    }
  }

  // 드래그 앤 드롭 종료 핸들러
  const handleDragEnd = async (result: DropResult) => {
    if (!result.destination) return

    const sourceIndex = result.source.index
    const destinationIndex = result.destination.index

    if (sourceIndex === destinationIndex) return

    // 로컬 상태 업데이트
    const newImages = Array.from(images)
    const [movedImage] = newImages.splice(sourceIndex, 1)
    newImages.splice(destinationIndex, 0, movedImage)

    // 각 이미지의 display_order 속성도 업데이트
    const updatedImages = newImages.map((image, index) => ({
      ...image,
      display_order: index
    }))

    // UI 즉시 업데이트
    setImages(updatedImages)

    // DB에 새로운 순서 저장
    await updateDisplayOrders(updatedImages)
  }

  // DB에 display_order 업데이트
  const updateDisplayOrders = async (orderedImages: GalleryImage[]) => {
    try {
      for (let i = 0; i < orderedImages.length; i++) {
        await supabase
          .from('gallery_images')
          .update({ display_order: i })
          .eq('id', orderedImages[i].id)
      }
    } catch (error) {
      console.error('Error updating display orders:', error)
      alert('순서 변경에 실패했습니다.')
      // 실패 시 다시 가져오기
      fetchImages()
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

      {images.length === 0 ? (
        <div className={`${styles.gallery} ${viewMode === 'list' ? styles.listView : styles.gridView}`}>
          <div className={styles.empty}>
            <p>아직 업로드된 이미지가 없습니다.</p>
            <p>이미지를 추가해주세요.</p>
          </div>
        </div>
      ) : viewMode === 'grid' ? (
        <div className={`${styles.gallery} ${styles.gridView}`}>
          {images.map((image) => (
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
          ))}
        </div>
      ) : (
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="gallery-list">
            {(provided) => (
              <div
                className={`${styles.gallery} ${styles.listView}`}
                {...provided.droppableProps}
                ref={provided.innerRef}
              >
                {images.map((image, index) => (
                  <Draggable
                    key={image.id}
                    draggableId={image.id.toString()}
                    index={index}
                  >
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className={`${styles.listItem} ${snapshot.isDragging ? styles.dragging : ''}`}
                      >
                        <div className={styles.listItemDragHandle}>⋮⋮</div>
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
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      )}
    </div>
  )
}

