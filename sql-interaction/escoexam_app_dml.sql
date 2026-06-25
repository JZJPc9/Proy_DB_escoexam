-- ============================================================
--  ESCOEXAM v1.0 — DML orientado a la aplicacion (Oracle)
--  Escuela Superior de Cómputo (ESCOM) — IPN
--  Materia: Bases de Datos
--  Profesora: Melara Abarca Rayna Elia
--  Equipo 7: Cruz Trujillo Javier, Garza Robles Gerardo,
--            Jimenez Zea Juan Pablo,
--            Velazquez de Los Santos Cristopher Gabriel
-- ============================================================
-- ESTRUCTURA DE MODULOS:
--   1. Autenticacion (Docente y Alumno)
--   2. Gestion de perfil
--   3. Modulo Docente — Bancos de Preguntas
--   4. Modulo Docente — Preguntas y Opciones
--   5. Modulo Alumno  — Examen de Prueba
--   6. Modulo Alumno  — Resultados e Historial
--   7. Baja de cuentas
-- ============================================================


-- ============================================================
--  MODULO 1 — AUTENTICACION
-- ============================================================

-- ------------------------------------------------------------
-- 1.1 Registro de un nuevo Docente
-- ------------------------------------------------------------
INSERT INTO DOCENTE (nombre, correo)
VALUES ('Melara Abarca Rayna Elia', 'remelara@ipn.mx');
COMMIT;

-- ------------------------------------------------------------
-- 1.2 Login de Docente
--     La app verifica que exista el correo; si devuelve 1 fila
--     el login es valido y se obtiene el id_docente para la sesion
-- ------------------------------------------------------------
SELECT id_docente, nombre
FROM   DOCENTE
WHERE  correo = 'remelara@ipn.mx';

-- ------------------------------------------------------------
-- 1.3 Registro de un nuevo Alumno
-- ------------------------------------------------------------
INSERT INTO ALUMNO (num_boleta, nombre, correo)
VALUES ('2023630001', 'Cruz Trujillo Javier', 'jcruz@alumno.ipn.mx');
COMMIT;

-- ------------------------------------------------------------
-- 1.4 Login de Alumno
--     La app verifica num_boleta; si devuelve 1 fila el login es valido
-- ------------------------------------------------------------
SELECT num_boleta, nombre
FROM   ALUMNO
WHERE  num_boleta = '2023630001';

-- ------------------------------------------------------------
-- 1.5 Verificar si un correo de Docente ya esta registrado
--     (validacion antes de INSERT para evitar duplicado en UQ)
-- ------------------------------------------------------------
SELECT COUNT(*) AS existe
FROM   DOCENTE
WHERE  correo = 'remelara@ipn.mx';

-- ------------------------------------------------------------
-- 1.6 Verificar si una boleta de Alumno ya esta registrada
-- ------------------------------------------------------------
SELECT COUNT(*) AS existe
FROM   ALUMNO
WHERE  num_boleta = '2023630001';


-- ============================================================
--  MODULO 2 — GESTION DE PERFIL
-- ============================================================

-- ------------------------------------------------------------
-- 2.1 Ver perfil del Docente en sesion
-- ------------------------------------------------------------
SELECT id_docente, nombre, correo
FROM   DOCENTE
WHERE  id_docente = 1;

-- ------------------------------------------------------------
-- 2.2 Actualizar nombre o correo del Docente
-- ------------------------------------------------------------
UPDATE DOCENTE
SET    nombre = 'Melara Abarca Reyna Elia',
       correo = 'remelara@escom.ipn.mx'
WHERE  id_docente = 1;
COMMIT;

-- ------------------------------------------------------------
-- 2.3 Ver perfil del Alumno en sesion
-- ------------------------------------------------------------
SELECT num_boleta, nombre, correo
FROM   ALUMNO
WHERE  num_boleta = '2023630001';

-- ------------------------------------------------------------
-- 2.4 Actualizar correo del Alumno
-- ------------------------------------------------------------
UPDATE ALUMNO
SET    correo = 'jcruz2023@alumno.ipn.mx'
WHERE  num_boleta = '2023630001';
COMMIT;

-- ------------------------------------------------------------
-- 2.5 Ver las materias asignadas al Docente en sesion
-- ------------------------------------------------------------
SELECT m.id_materia, m.nombre, m.descripcion
FROM   MATERIA m
WHERE  m.id_docente = 1
ORDER BY m.nombre;


-- ============================================================
--  MODULO 3 — DOCENTE: GESTION DE BANCOS DE PREGUNTAS
-- ============================================================

-- ------------------------------------------------------------
-- 3.1 Crear un nuevo Banco de Preguntas
-- ------------------------------------------------------------
INSERT INTO BANCO_PREGUNTAS (nombre, num_parcial, fecha_creacion, id_materia, id_docente)
VALUES ('Banco Parcial 1 - BD', 1, SYSDATE, 1, 1);
COMMIT;

-- ------------------------------------------------------------
-- 3.2 Ver todos los bancos que tiene el Docente en sesion
-- ------------------------------------------------------------
SELECT
    bp.id_banco,
    bp.nombre,
    bp.num_parcial,
    bp.fecha_creacion,
    m.nombre AS materia,
    COUNT(p.id_pregunta) AS total_preguntas
FROM   BANCO_PREGUNTAS bp
JOIN   MATERIA         m  ON m.id_materia  = bp.id_materia
LEFT JOIN PREGUNTA     p  ON p.id_banco    = bp.id_banco
WHERE  bp.id_docente = 1
GROUP BY bp.id_banco, bp.nombre, bp.num_parcial, bp.fecha_creacion, m.nombre
ORDER BY m.nombre, bp.num_parcial;

-- ------------------------------------------------------------
-- 3.3 Ver detalle de un banco especifico
-- ------------------------------------------------------------
SELECT
    bp.id_banco,
    bp.nombre,
    bp.num_parcial,
    bp.fecha_creacion,
    m.nombre  AS materia,
    d.nombre  AS docente
FROM   BANCO_PREGUNTAS bp
JOIN   MATERIA         m ON m.id_materia = bp.id_materia
JOIN   DOCENTE         d ON d.id_docente = bp.id_docente
WHERE  bp.id_banco = 1;

-- ------------------------------------------------------------
-- 3.4 Editar el nombre o parcial de un Banco
-- ------------------------------------------------------------
UPDATE BANCO_PREGUNTAS
SET    nombre      = 'Banco Parcial 1 - Bases de Datos',
       num_parcial = 1
WHERE  id_banco   = 1
  AND  id_docente = 1;  -- solo el docente dueno puede editar
COMMIT;

-- ------------------------------------------------------------
-- 3.5 Eliminar un banco completo
--     (sus preguntas y opciones se eliminan en cascada)
-- ------------------------------------------------------------
DELETE FROM BANCO_PREGUNTAS
WHERE  id_banco   = 1
  AND  id_docente = 1;  -- solo el docente dueno puede eliminar
COMMIT;


-- ============================================================
--  MODULO 4 — DOCENTE: GESTION DE PREGUNTAS Y OPCIONES
-- ============================================================

-- ------------------------------------------------------------
-- 4.1 Agregar una Pregunta al banco
-- ------------------------------------------------------------
INSERT INTO PREGUNTA (enunciado, dificultad, id_banco)
VALUES ('¿Que es una llave primaria?', 'Basico', 1);
COMMIT;

-- ------------------------------------------------------------
-- 4.2 Ver todas las preguntas de un banco (vista del docente)
-- ------------------------------------------------------------
SELECT
    p.id_pregunta,
    p.enunciado,
    p.dificultad,
    COUNT(o.id_opcion)                          AS total_opciones,
    SUM(CASE WHEN o.es_correcta = 1 THEN 1 ELSE 0 END) AS opciones_correctas
FROM   PREGUNTA p
LEFT JOIN OPCION o ON o.id_pregunta = p.id_pregunta
WHERE  p.id_banco = 1
GROUP BY p.id_pregunta, p.enunciado, p.dificultad
ORDER BY p.id_pregunta;

-- ------------------------------------------------------------
-- 4.3 Ver una pregunta con todas sus opciones
-- ------------------------------------------------------------
SELECT
    p.enunciado,
    p.dificultad,
    o.id_opcion,
    o.texto,
    o.es_correcta
FROM   PREGUNTA p
JOIN   OPCION   o ON o.id_pregunta = p.id_pregunta
WHERE  p.id_pregunta = 1
ORDER BY o.id_opcion;

-- ------------------------------------------------------------
-- 4.4 Editar el enunciado o dificultad de una pregunta
-- ------------------------------------------------------------
UPDATE PREGUNTA
SET    enunciado  = '¿Que funcion cumple una llave primaria en una tabla?',
       dificultad = 'Intermedio'
WHERE  id_pregunta = 1;
COMMIT;

-- ------------------------------------------------------------
-- 4.5 Eliminar una pregunta
--     (sus opciones se eliminan en cascada)
-- ------------------------------------------------------------
DELETE FROM PREGUNTA
WHERE  id_pregunta = 1;
COMMIT;

-- ------------------------------------------------------------
-- 4.6 Agregar opciones a una pregunta (minimo 3, maximo 5)
-- ------------------------------------------------------------
INSERT INTO OPCION (texto, es_correcta, id_pregunta)
VALUES ('Identifica de forma unica cada registro de la tabla', 1, 1);
INSERT INTO OPCION (texto, es_correcta, id_pregunta)
VALUES ('Es un campo que puede contener valores repetidos', 0, 1);
INSERT INTO OPCION (texto, es_correcta, id_pregunta)
VALUES ('Es un indice que se crea automaticamente', 0, 1);
COMMIT;

-- ------------------------------------------------------------
-- 4.7 Editar el texto de una opcion
-- ------------------------------------------------------------
UPDATE OPCION
SET    texto = 'Campo que garantiza la unicidad de cada fila'
WHERE  id_opcion = 1;
COMMIT;

-- ------------------------------------------------------------
-- 4.8 Cambiar cual opcion es la correcta
--     Paso 1: desmarcar la opcion correcta actual
--     Paso 2: marcar la nueva opcion correcta
-- ------------------------------------------------------------
UPDATE OPCION SET es_correcta = 0 WHERE id_pregunta = 1;
UPDATE OPCION SET es_correcta = 1 WHERE id_opcion   = 2;
COMMIT;

-- ------------------------------------------------------------
-- 4.9 Eliminar una opcion especifica
-- ------------------------------------------------------------
DELETE FROM OPCION
WHERE  id_opcion = 3;
COMMIT;


-- ============================================================
--  MODULO 5 — ALUMNO: EXAMEN DE PRUEBA
-- ============================================================

-- ------------------------------------------------------------
-- 5.1 Ver materias disponibles (que tengan al menos un banco)
-- ------------------------------------------------------------
SELECT DISTINCT
    m.id_materia,
    m.nombre       AS materia,
    d.nombre       AS docente
FROM   MATERIA         m
JOIN   DOCENTE         d  ON d.id_docente  = m.id_docente
JOIN   BANCO_PREGUNTAS bp ON bp.id_materia = m.id_materia
ORDER BY m.nombre;

-- ------------------------------------------------------------
-- 5.2 Ver bancos disponibles de una materia seleccionada
-- ------------------------------------------------------------
SELECT
    bp.id_banco,
    bp.nombre,
    bp.num_parcial,
    COUNT(p.id_pregunta) AS total_preguntas
FROM   BANCO_PREGUNTAS bp
LEFT JOIN PREGUNTA     p ON p.id_banco = bp.id_banco
WHERE  bp.id_materia = 1
GROUP BY bp.id_banco, bp.nombre, bp.num_parcial
ORDER BY bp.num_parcial;

-- ------------------------------------------------------------
-- 5.3 Generar examen: seleccionar N preguntas aleatorias del banco
--     El alumno solicitó 3 preguntas del banco 1
-- ------------------------------------------------------------
SELECT *
FROM (
    SELECT
        p.id_pregunta,
        p.enunciado,
        p.dificultad
    FROM   PREGUNTA p
    WHERE  p.id_banco = 1
    ORDER BY DBMS_RANDOM.VALUE
)
WHERE ROWNUM <= 3;

-- ------------------------------------------------------------
-- 5.4 Registrar el examen generado para el alumno
-- ------------------------------------------------------------
INSERT INTO EXAMEN_PRUEBA (fecha_hora, num_preguntas, num_boleta, id_banco)
VALUES (SYSTIMESTAMP, 3, '2023630001', 1);
COMMIT;

-- ------------------------------------------------------------
-- 5.5 Obtener el id del examen recien generado
--     (para usarlo al guardar el resultado)
-- ------------------------------------------------------------
SELECT id_examen
FROM   EXAMEN_PRUEBA
WHERE  num_boleta = '2023630001'
  AND  id_banco   = 1;

-- ------------------------------------------------------------
-- 5.6 Mostrar las opciones de cada pregunta al alumno
--     (sin revelar cual es la correcta — es_correcta excluido)
-- ------------------------------------------------------------
SELECT
    p.id_pregunta,
    p.enunciado,
    p.dificultad,
    o.id_opcion,
    o.texto
FROM   PREGUNTA p
JOIN   OPCION   o ON o.id_pregunta = p.id_pregunta
WHERE  p.id_pregunta IN (1, 2, 3)  -- IDs obtenidos en 5.3
ORDER BY p.id_pregunta, o.id_opcion;

-- ------------------------------------------------------------
-- 5.7 Calcular y registrar la calificacion al finalizar el examen
--     El alumno respondio: pregunta 1 → opcion 1 (correcta),
--                          pregunta 2 → opcion 4 (incorrecta),
--                          pregunta 3 → opcion 7 (correcta)
--     Calificacion = (correctas / total) * 10
-- ------------------------------------------------------------
INSERT INTO RESULTADO_ALUMNO (calificacion, id_examen, num_boleta)
VALUES (
    ROUND(
        (SELECT COUNT(*) * 10.0 / 3
         FROM   OPCION
         WHERE  id_opcion  IN (1, 4, 7)
           AND  es_correcta = 1),
    2),
    1,
    '2023630001'
);
COMMIT;


-- ============================================================
--  MODULO 6 — ALUMNO: RESULTADOS E HISTORIAL
-- ============================================================

-- ------------------------------------------------------------
-- 6.1 Ver la calificacion del examen recien terminado
-- ------------------------------------------------------------
SELECT
    r.calificacion,
    e.num_preguntas,
    e.fecha_hora,
    m.nombre    AS materia,
    bp.num_parcial
FROM   RESULTADO_ALUMNO r
JOIN   EXAMEN_PRUEBA    e  ON e.id_examen  = r.id_examen
JOIN   BANCO_PREGUNTAS bp  ON bp.id_banco  = e.id_banco
JOIN   MATERIA          m  ON m.id_materia = bp.id_materia
WHERE  r.id_examen  = 1
  AND  r.num_boleta = '2023630001';

-- ------------------------------------------------------------
-- 6.2 Ver historial completo de examenes del alumno
-- ------------------------------------------------------------
SELECT
    e.id_examen,
    e.fecha_hora,
    m.nombre       AS materia,
    bp.num_parcial,
    e.num_preguntas,
    r.calificacion
FROM   EXAMEN_PRUEBA    e
JOIN   BANCO_PREGUNTAS bp ON bp.id_banco  = e.id_banco
JOIN   MATERIA          m ON m.id_materia = bp.id_materia
LEFT JOIN RESULTADO_ALUMNO r ON r.id_examen  = e.id_examen
                             AND r.num_boleta = e.num_boleta
WHERE  e.num_boleta = '2023630001'
ORDER BY e.fecha_hora DESC;

-- ------------------------------------------------------------
-- 6.3 Ver ranking general de una materia y parcial
-- ------------------------------------------------------------
SELECT
    RANK() OVER (ORDER BY r.calificacion DESC) AS posicion,
    a.num_boleta,
    a.nombre       AS alumno,
    r.calificacion
FROM   RESULTADO_ALUMNO  r
JOIN   EXAMEN_PRUEBA     e  ON e.id_examen  = r.id_examen
JOIN   ALUMNO            a  ON a.num_boleta = r.num_boleta
JOIN   BANCO_PREGUNTAS  bp  ON bp.id_banco  = e.id_banco
WHERE  bp.id_materia  = 1
  AND  bp.num_parcial = 1
  AND  r.calificacion IS NOT NULL
ORDER BY posicion;

-- ------------------------------------------------------------
-- 6.4 Promedio personal del alumno por materia
-- ------------------------------------------------------------
SELECT
    m.nombre             AS materia,
    bp.num_parcial,
    COUNT(r.id_resultado) AS intentos,
    ROUND(AVG(r.calificacion), 2) AS promedio
FROM   RESULTADO_ALUMNO  r
JOIN   EXAMEN_PRUEBA     e  ON e.id_examen  = r.id_examen
JOIN   BANCO_PREGUNTAS  bp  ON bp.id_banco  = e.id_banco
JOIN   MATERIA           m  ON m.id_materia = bp.id_materia
WHERE  r.num_boleta   = '2023630001'
  AND  r.calificacion IS NOT NULL
GROUP BY m.nombre, bp.num_parcial
ORDER BY m.nombre, bp.num_parcial;


-- ============================================================
--  MODULO 7 — BAJA DE CUENTAS
-- ============================================================

-- ------------------------------------------------------------
-- 7.1 Dar de baja un Alumno
--     Sus examenes y resultados quedan con num_boleta en NULL
--     por el ON DELETE SET NULL definido en el DDL
-- ------------------------------------------------------------
DELETE FROM ALUMNO
WHERE  num_boleta = '2023630001';
COMMIT;

-- ------------------------------------------------------------
-- 7.2 Dar de baja un Docente
--     Sus materias quedan con id_docente en NULL
--     por el ON DELETE SET NULL definido en el DDL
-- ------------------------------------------------------------
DELETE FROM DOCENTE
WHERE  id_docente = 1;
COMMIT;

-- ============================================================
--  FIN DEL SCRIPT DML — ESCOEXAM v1.0
-- ============================================================
