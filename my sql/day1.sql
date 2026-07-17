USE ishandb;

CREATE TABLE students(
    student_name VARCHAR(14),
    roll_no INT,
    id INT,
    gender VARCHAR(5),
    address VARCHAR(12),
    country VARCHAR(10),
    gmail varchar(32)
    
);
desc students;
select * from students;
insert into students
values 
('ishan', 123432, 12348, 'male', 'ckrd', 'india', 'ishanmaji@gmail.com'),
('biman', 126732, 19048, 'male', 'kolkata', 'india', 'bimanmandal@gmail.com'),
('kusal', 123122, 12248, 'male', 'delhi', 'india', 'kusalghosh@gmail.com'),
('simon', 126852, 19548, 'male', 'khirai', 'india', 'simondas@gmail.com'),
('akash', 123202, 12748, 'male', 'garbeta', 'india', 'akashsingh@gmail.com'),
('manav', 1267852, 18048, 'male', 'howrah', 'india', 'manavmaiti@gmail.com'),
('sital', 123474, 12048, 'male', 'kalyani', 'india', 'sitaldey@gmail.com'),
('bishal', 126962, 15048, 'male', 'kolkata', 'india', 'bishalmandal@gmail.com');
select * from sttudents;



