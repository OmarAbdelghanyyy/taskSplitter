import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { supabase } from '@/config/supabase';

export default function Index() {
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSession = async () => {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('team_members')
        .select(`roles ( role_name )`)
        .eq('user_id', user.id)
        .single();

      if (!error) {
        setRole(data.roles.role_name);
      }

      setLoading(false);
    };

    loadSession();
  }, []);

  if (loading) return null;

  if (!role) {
    return <Redirect href="/(auth)/login" />;
  }

  return <Redirect href="/(tabs)" />;
}
