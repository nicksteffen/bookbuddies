'use client';
import { Platform, View, Text } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import resolveConfig from 'tailwindcss/resolveConfig';
import tailwindConfig from '@/tailwind.config'; // Adjust this path if your tailwind.config.js is not in the project root
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';

// Resolve the full Tailwind config to access theme colors directly for icons and dynamic styles
const fullConfig = resolveConfig(tailwindConfig);
const colors: any = fullConfig.theme.colors; // Use 'any' for simpler access to nested colors

export default function Test() {
  const { user } = useAuth();

  const bookId = '052a94e1-a17d-40f8-8005-f0fa2f73e472';
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers':
      'authorization, x-client-info, apikey, content-type',
  };

  async function callSimpleFunction() {
    try {
      const { data, error } = await supabase.rpc('hello_world');
      console.log('Simple Function Return:', data);
      console.log('Error:', error);
    } catch (error) {
      console.error('Call Simple Function Error:', error);
    }
  }

  const getRatings = async () => {
    try {
      const { data, error } = await supabase.rpc('get_ratings', {
        book_id: bookId,
      });
      console.log('func return');
      console.log(data);
      console.log(error);
    } catch (error) {
      console.error(error);
    }
  };

  if (Platform.OS !== 'web') {
    return (
      <SafeAreaView>
        <View>
          <Text className="text-lg font-bold color-red-500"> Tester page</Text>
        </View>
      </SafeAreaView>
    );
  }
  return (
    <div>
      <h1>Test Page</h1>
      <Button onClick={getRatings}> get getRatings</Button>
      <Button onClick={callSimpleFunction}> simple</Button>
    </div>
  );
}
