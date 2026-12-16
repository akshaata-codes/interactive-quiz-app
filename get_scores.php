<?php
header("Content-Type: application/json");
require "db.php";
 
$res = $conn->query("SELECT player_name AS name, category, score,
                     DATE_FORMAT(played_on, '%d/%m/%Y') AS date
                     FROM scores ORDER BY score DESC, played_on ASC LIMIT 10");
$rows = [];
while ($r = $res->fetch_assoc()) { $rows[] = $r; }
echo json_encode($rows);
$conn->close();
?>
