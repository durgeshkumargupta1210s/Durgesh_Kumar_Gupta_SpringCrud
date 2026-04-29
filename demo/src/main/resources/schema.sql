DROP TABLE IF EXISTS students;

CREATE TABLE students (
    id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    course VARCHAR(100) NOT NULL,
    PRIMARY KEY (id)
);

INSERT INTO students (name, email, course) VALUES ('John Doe', 'john@example.com', 'Computer Science');
INSERT INTO students (name, email, course) VALUES ('Jane Smith', 'jane@example.com', 'Data Science');
INSERT INTO students (name, email, course) VALUES ('Bob Johnson', 'bob@example.com', 'Web Development');
