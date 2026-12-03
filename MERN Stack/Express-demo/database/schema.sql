--courses table

CREATE TABLE IF NOT EXISTS project_courses(
    course_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    course_name VARCHAR(100) NOT NULL UNIQUE,
    duration INTEGER NOT NULL CHECK (duration > 0)
);


--students table

CREATE TABLE IF NOT EXISTS project_students(
    student_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    student_name VARCHAR(100) NOT NULL,
    age INTEGER NOT NULL CHECK (age BETWEEN 18 AND 30 ),
    email VARCHAR(150) NOT NULL UNIQUE,
    course_id INTEGER NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'Active',

    CONSTRAINT fk_project_course FOREIGN KEY (course_id) REFERENCES  project_courses(course_id)
);

