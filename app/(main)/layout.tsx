import { createClient } from '@/lib/supabase/server';
import MainLayoutClient from '@/components/layout/MainLayoutClient';

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const userName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || "User";

  return (
    <MainLayoutClient userName={userName}>
      {children}
    </MainLayoutClient>
  );
}
