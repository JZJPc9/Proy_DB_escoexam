import { supabase } from './supabaseClient';

export const partialService = {
  /**
   * Crea un nuevo parcial asociado a una materia
   */
  async createPartial(subjectId, name) {
    const { data, error } = await supabase
      .from('partials')
      .insert([{ subject_id: subjectId, name }])
      .select();

    if (error) throw error;
    return data[0];
  },

  /**
   * Obtiene los parciales de una materia específica
   */
  async getPartialsBySubject(subjectId) {
    const { data, error } = await supabase
      .from('partials')
      .select('*')
      .eq('subject_id', subjectId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data;
  },

  /**
   * Elimina un parcial
   */
  async deletePartial(partialId) {
    const { error } = await supabase
      .from('partials')
      .delete()
      .eq('id', partialId);

    if (error) throw error;
    return true;
  },

  /**
   * Crea una pregunta en el banco del parcial
   * @param {Object} questionData - { partial_id, question_text, options, correct_option }
   */
  async createQuestion(questionData) {
    const { data, error } = await supabase
      .from('questions')
      .insert([questionData])
      .select();

    if (error) throw error;
    return data[0];
  },

  /**
   * Obtiene todas las preguntas de un parcial
   */
  async getQuestionsByPartial(partialId) {
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .eq('partial_id', partialId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  /**
   * Elimina una pregunta
   */
  async deleteQuestion(questionId) {
    const { error } = await supabase
      .from('questions')
      .delete()
      .eq('id', questionId);

    if (error) throw error;
    return true;
  }
};
