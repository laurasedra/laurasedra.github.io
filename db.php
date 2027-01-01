<?php
$servername = "127.0.0.1";;
$username = "root";
$password = "Jerry";
$dbname = "portfolio_db";

try {
    $conn = mysqli_connect($servername, $username, $password, $dbname);
} catch (mysqli_sql_exception $e) {
    die("Connection failed: " . $e->getMessage());
}
?>

