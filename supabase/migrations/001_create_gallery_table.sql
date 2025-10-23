-- 갤러리 이미지 테이블 생성
CREATE TABLE IF NOT EXISTS gallery_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  image_url TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 인덱스 생성
CREATE INDEX idx_gallery_images_display_order ON gallery_images(display_order);
CREATE INDEX idx_gallery_images_created_at ON gallery_images(created_at DESC);

-- RLS (Row Level Security) 활성화
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

-- 공개 읽기 정책 (모든 사용자가 갤러리 이미지를 볼 수 있음)
CREATE POLICY "Gallery images are viewable by everyone"
  ON gallery_images FOR SELECT
  USING (true);

-- 인증된 사용자만 삽입, 수정, 삭제 가능
CREATE POLICY "Authenticated users can insert gallery images"
  ON gallery_images FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update gallery images"
  ON gallery_images FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can delete gallery images"
  ON gallery_images FOR DELETE
  TO authenticated
  USING (true);

-- updated_at 자동 업데이트 함수
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc'::text, NOW());
  RETURN NEW;
END;
$$ language 'plpgsql';

-- updated_at 트리거
CREATE TRIGGER update_gallery_images_updated_at
  BEFORE UPDATE ON gallery_images
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Storage 버킷 생성 (Supabase UI에서 수동으로 생성하거나 아래 명령 실행)
-- INSERT INTO storage.buckets (id, name, public) VALUES ('gallery', 'gallery', true);

-- Storage 정책
-- CREATE POLICY "Gallery images are publicly accessible"
--   ON storage.objects FOR SELECT
--   USING (bucket_id = 'gallery');

-- CREATE POLICY "Authenticated users can upload gallery images"
--   ON storage.objects FOR INSERT
--   TO authenticated
--   WITH CHECK (bucket_id = 'gallery');

-- CREATE POLICY "Authenticated users can delete gallery images"
--   ON storage.objects FOR DELETE
--   TO authenticated
--   USING (bucket_id = 'gallery');

