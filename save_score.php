<?php
header("Content-Type: application/json");
require "db.php";
 
$data = json_decode(file_get_contents("php://input"), true);
if (!$data || empty($data["name"])) {
    http_response_code(400);
    echo json_encode(["status" => "invalid"]);
    exit;
}
$stmt = $conn->prepare("INSERT INTO scores (player_name, category, score) VALUES (?, ?, ?)");
$stmt->bind_param("ssi", $data["name"], $data["category"], $data["score"]);
$stmt->execute();
echo json_encode(["status" => "saved"]);
$stmt->close();
$conn->close();
?>
