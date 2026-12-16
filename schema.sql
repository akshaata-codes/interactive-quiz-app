CREATE DATABASE IF NOT EXISTS quiz_db;
USE quiz_db;
 
CREATE TABLE IF NOT EXISTS scores (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    player_name VARCHAR(50)  NOT NULL,
    category    VARCHAR(50)  NOT NULL,
    score       INT          NOT NULL,
    played_on   TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
);
