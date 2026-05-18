-- Tạo kiểu dữ liệu Enum cho loại đối tác ngân hàng và trạng thái
CREATE TYPE public.bank_partner_type AS ENUM ('vcb', 'momo', 'tcb', 'mb', 'vpb', 'zalopay', 'tpb', 'bidv');
CREATE TYPE public.account_status_type AS ENUM ('connected', 'warning');

-- Tạo bảng accounts
CREATE TABLE public.accounts (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  type public.bank_partner_type NOT NULL,
  title text NOT NULL,
  account_number text NOT NULL,
  balance numeric DEFAULT 0 NOT NULL,
  status public.account_status_type DEFAULT 'connected' NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Bật Row Level Security (RLS) để bảo mật dữ liệu
ALTER TABLE public.accounts ENABLE ROW LEVEL SECURITY;

-- Tạo Policies (Chính sách bảo mật) để người dùng chỉ xem/sửa được dữ liệu của chính họ
CREATE POLICY "Users can view their own accounts."
  ON public.accounts FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own accounts."
  ON public.accounts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own accounts."
  ON public.accounts FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own accounts."
  ON public.accounts FOR DELETE
  USING (auth.uid() = user_id);

-- Tạo Trigger để tự động cập nhật trường updated_at mỗi khi có thay đổi
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_accounts_updated
  BEFORE UPDATE ON public.accounts
  FOR EACH ROW
  EXECUTE PROCEDURE public.handle_updated_at();
