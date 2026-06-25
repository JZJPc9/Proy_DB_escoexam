-- =============================================================================
-- EXAMAT DATABASE SCHEMA
-- Target: PostgreSQL (Supabase)
-- Description: Initial setup for educational evaluation system.
-- =============================================================================

-- 1. Tabla de Perfiles (Extensión de auth.users)
-- Importante: Esta tabla se vincula con la tabla de autenticación interna de Supabase
CREATE TABLE profiles (
  id uuid REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name text,
  role text CHECK (role IN ('professor', 'student')),
  created_at timestamp with time zone DEFAULT now()
);

-- 2. Tabla de Materias
CREATE TABLE subjects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  professor_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  created_at timestamp with time zone DEFAULT now()
);

-- 3. Tabla de Parciales
CREATE TABLE partials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_id uuid REFERENCES subjects(id) ON DELETE CASCADE,
  name text NOT NULL,
  created_at timestamp with time zone DEFAULT now()
);

-- 4. Tabla de Preguntas (El Banco de Preguntas)
CREATE TABLE questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  partial_id uuid REFERENCES partials(id) ON DELETE CASCADE,
  question_text text NOT NULL,
  options jsonb NOT NULL, -- Formato: {"a": "Respuesta 1", "b": "Respuesta 2"...}
  correct_option text NOT NULL, -- Ejemplo: 'a'
  created_at timestamp with time zone DEFAULT now()
);

-- 5. Tabla de Exámenes (La Plantilla de Configuración)
CREATE TABLE exams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  partial_id uuid REFERENCES partials(id) ON DELETE CASCADE,
  title text NOT NULL,
  num_questions int NOT NULL, -- Cantidad de preguntas que se sortearán del banco
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now()
);

-- 6. Tabla de Intentos (Soporta Alumnos Registrados e Invitados)
CREATE TABLE attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_id uuid REFERENCES exams(id) ON DELETE SET NULL,
  student_id uuid REFERENCES profiles(id) ON DELETE SET NULL, -- NULL si es invitado
  guest_name text, -- Se llena solo si student_id es NULL
  score float,
  started_at timestamp with time zone DEFAULT now(),
  finished_at timestamp with time zone
);

-- 7. Tabla de Preguntas Asignadas por Intento (Control de Sorteo y Orden)
CREATE TABLE attempt_questions (
  attempt_id uuid REFERENCES attempts(id) ON DELETE CASCADE,
  question_id uuid REFERENCES questions(id) ON DELETE CASCADE,
  order_index int NOT NULL, -- Posición de la pregunta en este intento específico
  PRIMARY KEY (attempt_id, question_id)
);

-- 8. Tabla de Respuestas Individuales
CREATE TABLE answers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  attempt_id uuid REFERENCES attempts(id) ON DELETE CASCADE,
  question_id uuid REFERENCES questions(id) ON DELETE CASCADE,
  student_answer text,
  is_correct boolean,
  created_at timestamp with time zone DEFAULT now()
);

-- =============================================================================
-- SEGURIDAD (Row Level Security - RLS)
-- =============================================================================

-- Habilitar RLS en todas las tablas
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE partials ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE attempt_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE answers ENABLE ROW LEVEL SECURITY;

-- Nota: Las políticas específicas de acceso (quién puede leer/escribir)
-- se configurarán conforme desarrollemos cada módulo.
