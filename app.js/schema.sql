CREATE TABLE users (
    email VARCHAR(255) PRIMARY KEY,
    created_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO users (email) 
VALUES ('Katie34@yahoo.com'), ('Tunde@gmail.com');

SELECT 
    CASE
    WHEN email LIKE '%@gmail.com%' THEN 'gmail'
    WHEN email LIKE '%@yahoo.com%' THEN 'yahoo'
    WHEN email LIKE '%@hotmail.com%' THEN 'hotmail'
    ELSE 'other'
    END AS provider,
    COUNT(*) AS total_users
FROM users
GROUP BY provider
ORDER BY total_users DESC;