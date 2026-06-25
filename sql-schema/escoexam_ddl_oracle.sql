-- ============================================================
--  ESCOEXAM v1.0 — Script DDL (Oracle Database)
--  Escuela Superior de Cómputo (ESCOM) — IPN
--  Materia: Bases de Datos
--  Profesora: Melara Abarca Rayna Elia
--  Equipo 7: Cruz Trujillo Javier, Garza Robles Gerardo,
--            Jimenez Zea Juan Pablo,
--            Velazquez de Los Santos Cristopher Gabriel
-- ============================================================

-- ------------------------------------------------------------
-- 1. DOCENTE
-- ------------------------------------------------------------
CREATE TABLE DOCENTE (
    id_docente  NUMBER        GENERATED ALWAYS AS IDENTITY,
    nombre      VARCHAR2(150) NOT NULL,
    correo      VARCHAR2(100) NOT NULL,
    CONSTRAINT PK_DOCENTE        PRIMARY KEY (id_docente),
    CONSTRAINT UQ_DOCENTE_correo UNIQUE      (correo)
);

-- ------------------------------------------------------------
-- 2. MATERIA
--    Cada materia es impartida por exactamente un docente
-- ------------------------------------------------------------
CREATE TABLE MATERIA (
    id_materia  NUMBER        GENERATED ALWAYS AS IDENTITY,
    nombre      VARCHAR2(100) NOT NULL,
    descripcion VARCHAR2(255)     NULL,
    id_docente  NUMBER        NOT NULL,
    CONSTRAINT PK_MATERIA         PRIMARY KEY (id_materia),
    CONSTRAINT FK_MATERIA_docente FOREIGN KEY (id_docente)
        REFERENCES DOCENTE(id_docente)
        ON DELETE SET NULL
);

-- ------------------------------------------------------------
-- 3. BANCO_PREGUNTAS
--    Pertenece a una materia y fue creado por un docente
-- ------------------------------------------------------------
CREATE TABLE BANCO_PREGUNTAS (
    id_banco       NUMBER        GENERATED ALWAYS AS IDENTITY,
    nombre         VARCHAR2(100) NOT NULL,
    num_parcial    NUMBER(1)     NOT NULL,
    fecha_creacion DATE          NOT NULL,
    id_materia     NUMBER        NOT NULL,
    id_docente     NUMBER        NOT NULL,
    CONSTRAINT PK_BANCO           PRIMARY KEY (id_banco),
    CONSTRAINT CHK_BANCO_parcial  CHECK (num_parcial IN (1, 2, 3)),
    CONSTRAINT FK_BANCO_materia   FOREIGN KEY (id_materia)
        REFERENCES MATERIA(id_materia)
        ON DELETE SET NULL,
    CONSTRAINT FK_BANCO_docente   FOREIGN KEY (id_docente)
        REFERENCES DOCENTE(id_docente)
        ON DELETE SET NULL
);

-- ------------------------------------------------------------
-- 4. PREGUNTA
-- ------------------------------------------------------------
CREATE TABLE PREGUNTA (
    id_pregunta NUMBER        GENERATED ALWAYS AS IDENTITY,
    enunciado   CLOB          NOT NULL,
    dificultad  VARCHAR2(20)  NOT NULL,
    id_banco    NUMBER        NOT NULL,
    CONSTRAINT PK_PREGUNTA         PRIMARY KEY (id_pregunta),
    CONSTRAINT CHK_PREGUNTA_dific  CHECK (dificultad IN ('Basico', 'Intermedio', 'Avanzado')),
    CONSTRAINT FK_PREGUNTA_banco   FOREIGN KEY (id_banco)
        REFERENCES BANCO_PREGUNTAS(id_banco)
        ON DELETE CASCADE
);

-- ------------------------------------------------------------
-- 5. OPCION
-- ------------------------------------------------------------
CREATE TABLE OPCION (
    id_opcion   NUMBER        GENERATED ALWAYS AS IDENTITY,
    texto       VARCHAR2(255) NOT NULL,
    es_correcta NUMBER(1)     DEFAULT 0 NOT NULL,
    id_pregunta NUMBER        NOT NULL,
    CONSTRAINT PK_OPCION           PRIMARY KEY (id_opcion),
    CONSTRAINT CHK_OPCION_correct  CHECK (es_correcta IN (0, 1)),
    CONSTRAINT FK_OPCION_pregunta  FOREIGN KEY (id_pregunta)
        REFERENCES PREGUNTA(id_pregunta)
        ON DELETE CASCADE
);

-- ------------------------------------------------------------
-- 6. ALUMNO
-- ------------------------------------------------------------
CREATE TABLE ALUMNO (
    num_boleta  VARCHAR2(10)  NOT NULL,
    nombre      VARCHAR2(150) NOT NULL,
    correo      VARCHAR2(100)     NULL,
    CONSTRAINT PK_ALUMNO PRIMARY KEY (num_boleta)
);

-- ------------------------------------------------------------
-- 7. EXAMEN_PRUEBA
--    Relacion 1:1 con BANCO_PREGUNTAS (UNIQUE en id_banco)
-- ------------------------------------------------------------
CREATE TABLE EXAMEN_PRUEBA (
    id_examen     NUMBER       GENERATED ALWAYS AS IDENTITY,
    fecha_hora    TIMESTAMP    NOT NULL,
    num_preguntas NUMBER       NOT NULL,
    num_boleta    VARCHAR2(10) NOT NULL,
    id_banco      NUMBER       NOT NULL,
    CONSTRAINT PK_EXAMEN          PRIMARY KEY (id_examen),
    CONSTRAINT UQ_EXAMEN_banco    UNIQUE      (id_banco),
    CONSTRAINT CHK_EXAMEN_npregs  CHECK (num_preguntas > 0),
    CONSTRAINT FK_EXAMEN_alumno   FOREIGN KEY (num_boleta)
        REFERENCES ALUMNO(num_boleta)
        ON DELETE SET NULL,
    CONSTRAINT FK_EXAMEN_banco    FOREIGN KEY (id_banco)
        REFERENCES BANCO_PREGUNTAS(id_banco)
        ON DELETE SET NULL
);

-- ------------------------------------------------------------
-- 8. RESULTADO_ALUMNO
-- ------------------------------------------------------------
CREATE TABLE RESULTADO_ALUMNO (
    id_resultado NUMBER        GENERATED ALWAYS AS IDENTITY,
    calificacion NUMBER(4,2)       NULL,
    id_examen    NUMBER        NOT NULL,
    num_boleta   VARCHAR2(10)  NOT NULL,
    CONSTRAINT PK_RESULTADO        PRIMARY KEY (id_resultado),
    CONSTRAINT CHK_RESULT_calif    CHECK (calificacion IS NULL OR calificacion BETWEEN 0 AND 10),
    CONSTRAINT FK_RESULT_examen    FOREIGN KEY (id_examen)
        REFERENCES EXAMEN_PRUEBA(id_examen)
        ON DELETE CASCADE,
    CONSTRAINT FK_RESULT_alumno    FOREIGN KEY (num_boleta)
        REFERENCES ALUMNO(num_boleta)
        ON DELETE SET NULL
);

-- ============================================================
--  FIN DEL SCRIPT DDL — ESCOEXAM v1.0
-- ============================================================
