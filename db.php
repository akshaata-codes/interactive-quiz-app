<?php
$conn = new mysqli("localhost", "root", "", "quiz_db");
if ($conn->connect_error) {
    http_response_code(500);
    die(json_encode(["error" => "Database connection failed"]));
}
?>
