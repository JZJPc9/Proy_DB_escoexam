import { supabase } from './supabaseClient';

export const subjectService = {
  /**
   * Crea una nueva materia asociada al profesor actual
   * @param {string} name - Nombre de la materia
   * @param {string} professorId - ID del profesor (auth.uid())
   */
  async createSubject(name, professorId) {
    const { data, error } = await supabase
      .from('subjects')
      .insert([
        { name, professor_id: professorId }
      ])
      .select();

    if (error) throw error;
    return data[0];
  },

  /**
   * Obtiene todas las materias de un profesor específico
   * @param {string} professorId - ID del profesor
   */
  async getProfessorSubjects(professorId) {
    const { data, error } = await supabase
      .from('subjects')
      .select('*')
      .eq('professor_id', professorId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  /**
   * Elimina una materia
   * @param {string} subjectId - ID de la materia a eliminar
   */
  async deleteSubject(subjectId) {
    const { error } = await supabase
      .from('subjects')
      .delete()
      .eq('id', subjectId);

    if (error) throw error;
    return true;
  }
};
