import { supabase } from './supabaseClient';

export const attemptService = {
  /**
   * Inicia un intento de examen:
   * 1. Obtiene la cantidad de preguntas requeridas.
   * 2. Sortea aleatoriamente las preguntas del banco.
   * 3. Mezcla el orden de las preguntas.
   * 4. Crea el registro del intento y la asignación de preguntas.
   */
  async startExam(examId, studentId = null, guestName = null) {
    // 1. Obtener configuración del examen y sus preguntas asociadas
    const { data: exam, error: examError } = await supabase
      .from('exams')
      .select('num_questions, partial_id')
      .eq('id', examId)
      .single();

    if (examError) throw examError;

    const { data: allQuestions, error: qError } = await supabase
      .from('questions')
      .select('*')
      .eq('partial_id', exam.partial_id);

    if (qError) throw qError;

    // 2. Sorteo Aleatorio (Random Selection)
    const shuffledPool = [...allQuestions].sort(() => 0.5 - Math.random());
    const selectedQuestions = shuffledPool.slice(0, exam.num_questions);

    // 3. Crear el registro del intento
    const { data: attempt, error: attError } = await supabase
      .from('attempts')
      .insert([
        {
          exam_id: examId,
          student_id: studentId,
          guest_name: guestName,
          started_at: new Date().toISOString()
        }
      ])
      .select()
      .single();

    if (attError) throw attError;

    // 4. Guardar la selección y el orden (Sorteo persistido)
    const attemptQuestions = selectedQuestions.map((q, index) => ({
      attempt_id: attempt.id,
      question_id: q.id,
      order_index: index + 1
    }));

    const { error: aqError } = await supabase
      .from('attempt_questions')
      .insert(attemptQuestions);

    if (aqError) throw aqError;

    return { attempt, questions: selectedQuestions };
  },

  /**
   * Finaliza el examen, calcula la nota y guarda las respuestas
   */
  async submitExam(attemptId, answersArray) {
    // answersArray format: [{ question_id: '...', student_answer: 'a' }, ...]

    let correctCount = 0;
    const detailedAnswers = [];

    // 1. Validar cada respuesta comparándola con el banco de preguntas
    for (const ans of answersArray) {
      const { data: qData } = await supabase
        .from('questions')
        .select('correct_option')
        .eq('id', ans.question_id)
        .single();

      const isCorrect = qData?.correct_option === ans.student_answer;
      if (isCorrect) correctCount++;

      detailedAnswers.push({
        attempt_id: attemptId,
        question_id: ans.question_id,
        student_answer: ans.student_answer,
        is_correct: isCorrect
      });
    }

    // 2. Guardar respuestas detalladas
    const { error: ansError } = await supabase
      .from('answers')
      .insert(detailedAnswers);

    if (ansError) throw ansError;

    // 3. Calcular nota final (porcentaje)
    const score = (correctCount / answersArray.length) * 100;

    // 4. Actualizar el intento con la nota y fecha de fin
    const { error: updateError } = await supabase
      .from('attempts')
      .update({
        score: score,
        finished_at: new Date().toISOString()
      })
      .eq('id', attemptId);

    if (updateError) throw updateError;

    return { score };
  }
};
