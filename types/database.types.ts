export type Database = {
  public: {
    Tables: {
      gallery_images: {
        Row: {
          id: string
          title: string
          image_url: string
          storage_path: string
          display_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          image_url: string
          storage_path: string
          display_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          image_url?: string
          storage_path?: string
          display_order?: number
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}

export type GalleryImage = Database['public']['Tables']['gallery_images']['Row']

