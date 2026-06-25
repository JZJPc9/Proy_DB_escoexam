import { createClient } from '@supabase/supabase-js'

// Obtenemos las variables de entorno configuradas en Vite
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Faltan las variables de entorno VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY. Por favor, verifica tu archivo .env')
}

// Inicializamos el cliente de Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
