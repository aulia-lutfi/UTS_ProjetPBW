<?php
$host = 'sql212.infinityfree.com';
$db   = 'if0_41615134_commentdb';
$user = 'if0_41615134';
$pass = 'z74gz7Q4dv5O';
$conn = mysqli_connect($host, $user, $pass, $db);
if (!$conn) {
    die(json_encode(["status" => "error", "pesan" => "Koneksi GAGAL: " . mysqli_connect_error()]));
}
mysqli_set_charset($conn, "utf8mb4");
?>