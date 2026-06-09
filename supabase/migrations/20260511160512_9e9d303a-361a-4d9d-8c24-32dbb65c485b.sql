-- bookings
CREATE TABLE public.bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  service TEXT NOT NULL,
  preferred_date DATE,
  group_size INTEGER,
  message TEXT,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','read','archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can create a booking" ON public.bookings FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE TABLE public.contact_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','read','archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a contact message" ON public.contact_messages FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE TYPE public.app_role AS ENUM ('admin','user');
CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE POLICY "Admins can view user roles" ON public.user_roles FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));

CREATE POLICY "Admins can view bookings" ON public.bookings FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins can update bookings" ON public.bookings FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins can delete bookings" ON public.bookings FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));

CREATE POLICY "Admins can view contact messages" ON public.contact_messages FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins can update contact messages" ON public.contact_messages FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins can delete contact messages" ON public.contact_messages FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));

CREATE OR REPLACE FUNCTION public.admin_check_code(_code text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$ SELECT _code = '123'; $$;

CREATE OR REPLACE FUNCTION public.admin_list_bookings(_code text)
RETURNS SETOF public.bookings LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.admin_check_code(_code) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  RETURN QUERY SELECT * FROM public.bookings ORDER BY created_at DESC;
END;$$;

CREATE OR REPLACE FUNCTION public.admin_list_messages(_code text)
RETURNS SETOF public.contact_messages LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.admin_check_code(_code) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  RETURN QUERY SELECT * FROM public.contact_messages ORDER BY created_at DESC;
END;$$;

CREATE OR REPLACE FUNCTION public.admin_update_status(_code text,_table text,_id uuid,_status text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.admin_check_code(_code) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  IF _status NOT IN ('new','read','archived') THEN RAISE EXCEPTION 'Invalid status'; END IF;
  IF _table='bookings' THEN UPDATE public.bookings SET status=_status WHERE id=_id;
  ELSIF _table='contact_messages' THEN UPDATE public.contact_messages SET status=_status WHERE id=_id;
  ELSE RAISE EXCEPTION 'Invalid table'; END IF;
END;$$;

CREATE OR REPLACE FUNCTION public.admin_delete_row(_code text,_table text,_id uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.admin_check_code(_code) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  IF _table='bookings' THEN DELETE FROM public.bookings WHERE id=_id;
  ELSIF _table='contact_messages' THEN DELETE FROM public.contact_messages WHERE id=_id;
  ELSE RAISE EXCEPTION 'Invalid table'; END IF;
END;$$;

CREATE TABLE public.gallery_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL CHECK (type IN ('image','video')),
  storage_path text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view gallery items" ON public.gallery_items FOR SELECT USING (true);
CREATE INDEX idx_gallery_items_sort ON public.gallery_items (sort_order, created_at DESC);

INSERT INTO storage.buckets (id,name,public) VALUES ('gallery','gallery',true) ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Anyone can upload to gallery" ON storage.objects FOR INSERT WITH CHECK (bucket_id='gallery');

CREATE OR REPLACE FUNCTION public.admin_add_gallery_item(_code text,_type text,_storage_path text,_sort_order int DEFAULT 0)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _id uuid;
BEGIN
  IF NOT public.admin_check_code(_code) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  IF _type NOT IN ('image','video') THEN RAISE EXCEPTION 'Invalid type'; END IF;
  INSERT INTO public.gallery_items(type,storage_path,sort_order) VALUES(_type,_storage_path,COALESCE(_sort_order,0)) RETURNING id INTO _id;
  RETURN _id;
END;$$;

CREATE OR REPLACE FUNCTION public.admin_delete_gallery_item(_code text,_id uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _path text;
BEGIN
  IF NOT public.admin_check_code(_code) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  SELECT storage_path INTO _path FROM public.gallery_items WHERE id=_id;
  IF _path IS NOT NULL THEN DELETE FROM storage.objects WHERE bucket_id='gallery' AND name=_path; END IF;
  DELETE FROM public.gallery_items WHERE id=_id;
END;$$;