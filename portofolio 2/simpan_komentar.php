<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include 'koneksi.php';

if (empty($_POST['nama']) || empty($_POST['pesan'])) {
    echo json_encode(["status" => "error", "pesan" => "Nama dan pesan wajib diisi!"]);
    exit();
}

$nama  = htmlspecialchars(strip_tags($_POST['nama']));
$email = htmlspecialchars(strip_tags($_POST['email'] ?? ''));
$pesan = htmlspecialchars(strip_tags($_POST['pesan']));

$stmt = mysqli_prepare($conn, "INSERT INTO comments (nama, email, pesan) VALUES (?, ?, ?)");
mysqli_stmt_bind_param($stmt, "sss", $nama, $email, $pesan);

if (mysqli_stmt_execute($stmt)) {
    echo json_encode(["status" => "success", "pesan" => "Komentar berhasil dikirim!"]);
} else {
    echo json_encode(["status" => "error", "pesan" => "Gagal: " . mysqli_error($conn)]);
}

mysqli_stmt_close($stmt);
mysqli_close($conn);
?>