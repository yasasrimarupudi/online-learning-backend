-- Plans
INSERT OR IGNORE INTO subscriptions_plans (id, name, price, duration)
VALUES (1,'Plus',999,'monthly'), (2,'Iconic',2999,'monthly');

-- Demo users
INSERT OR IGNORE INTO users (id, name, email, password, role) VALUES
(1,'John Doe','john@example.com','$2a$10$w0R9o5LboYzv7XQq6Y0z7O6aTg0vQm0Z1M1dV2bDq1nI7s5bqfWwK','learner'),
(2,'Dr. Sarah Kumar','sarah@example.com','$2a$10$w0R9o5LboYzv7XQq6Y0z7O6aTg0vQm0Z1M1dV2bDq1nI7s5bqfWwK','educator');

-- Educator
INSERT OR IGNORE INTO educators (id, user_id, subjects, qualification, experience, bio, rating, is_verified)
VALUES (1,2,'Physics','PhD in Physics, IIT Delhi',8,'8+ years...',4.8,1);

-- Courses
INSERT OR IGNORE INTO courses (id, title, description, educator_id, target_exam, duration, language, price, discounted_price, rating, type, thumbnail)
VALUES
(101,'Complete Physics for JEE Main + Advanced','Comprehensive course...',1,'JEE','6 months','English',5999,3999,4.7,'recorded','');

-- Lessons
INSERT OR IGNORE INTO lessons (id, course_id, title, description, video_url, duration, order_index, is_free)
VALUES
(1001,101,'Introduction to Mechanics','Basics','https://video/1',2700,1,1),
(1002,101,'Laws of Motion','Newton','https://video/2',2800,2,0);

-- Live classes
INSERT OR IGNORE INTO live_classes (id, course_id, title, educator_id, scheduled_at, duration, max_students, status)
VALUES (201,101,'Problem Solving Session - Mechanics',1,datetime('now','+1 day'),90,500,'scheduled');

-- Tests
INSERT OR IGNORE INTO tests (id, course_id, title, type, duration, max_marks)
VALUES (301,101,'JEE Main Mock Test - 1','mock',180,360);

-- Test questions
INSERT OR IGNORE INTO test_questions (test_id, question, option1, option2, option3, option4, correct_option, marks, negative_marks)
VALUES
(301,'A particle moves with...','10 m/s','20 m/s','30 m/s','40 m/s',2,4,1);

-- Materials
INSERT OR IGNORE INTO study_materials (course_id, title, type, url, size)
VALUES (101,'Physics Formula Sheet','pdf','https://docs/physics.pdf','2.5 MB');
