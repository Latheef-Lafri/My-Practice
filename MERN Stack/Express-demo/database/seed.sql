--insert courses
INSERT INTO project_courses(course_name,duration)
VALUES
('Software Engineering',24),
('Information Technology',24),
('Computer Science',36),
('Cyber Security',18)
ON CONFLICT (course_name) DO NOTHING;



--insert students
INSERT INTO project_students(student_name,age,email,course_id)
VALUES
('Raja',21,'raja@gmail.com',(SELECT course_id FROM project_courses WHERE course_name='Software Engineering')),
('Raj',20,'raj@gmail.com',(SELECT course_id FROM project_courses WHERE course_name='Information Technology'))
ON CONFLICT (email) DO NOTHING;