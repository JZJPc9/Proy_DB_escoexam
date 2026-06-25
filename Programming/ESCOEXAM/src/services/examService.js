import { supabase } from './supabaseClient';

export const examService = {
  /**
   * Crea una nueva plantilla de examen
   */
  async createExam(examData) {
    const { data, error } = await supabase
      .from('exams')
      .insert([examData])
      .select();

    if (error) throw error;
    return data[0];
  },

  /**
   * Obtiene los exámenes asociados a un parcial
   */
  async getExamsByPartial(partialId) {
    const { data, error } = await supabase
      .from('exams')
      .select('*')
      .eq('partial_id', partialId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  /**
   * Actualiza la configuración de un examen
   */
  async updateExam(examId, updates) {
    const { data, error } = await supabase
      .from('exams')
      .update(updates)
      .eq('id', examId)
      .select();

    if (error) throw error;
    return data[0];
  },

  /**
   * Elimina un examen
   */
  async deleteExam(examId) {
    const { error } = await supabase
      .from('exams')
      .delete()
      .eq('id', examId);

    if (error) throw error;
    return true;
  },

  /**
   * Obtiene todos los exámenes activos (para la vista del alumno)
   */
  async getActiveExams() {
    const { data, error } = await supabase
      .from('exams')
      .select('*, partials(name)')
      .eq('is_active', true);

    if (error) throw error;
    return data;
  },

  /**
   * Obtiene todos los intentos asociados a un examen específico
   * Incluye la información del perfil del alumno si existe
   */
  async getExamAttempts(examId) {
    const { data, error } = await supabase
      .from('attempts')
      .select('*, profiles(full_name)')
      .eq('exam_id', examId)
      .order('finished_at', { ascending: false });

    if (error) throw error;
    return data;
  }
};
