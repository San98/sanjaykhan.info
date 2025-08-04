import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://nrtwklrasgghuywfwiwy.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5ydHdrbHJhc2dnaHV5d2Z3aXd5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQxNDI2ODIsImV4cCI6MjA2OTcxODY4Mn0.bzvNdvaoOppzoLICnwf5SEscU4dlBNm-g-Q2HyDerZI'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)