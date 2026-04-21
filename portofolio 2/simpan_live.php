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
$pesan = htmlspecialchars(strip_tags($_POST['pesan']));

// Cek apakah owner (password khusus kamu)
$OWNER_PASSWORD = "Aulialtfi18"; // ganti password ini
$is_owner = 0;
if (!empty($_POST['owner_pass']) && $_POST['owner_pass'] === $OWNER_PASSWORD) {
    $is_owner = 1;
}

$stmt = mysqli_prepare($conn, "INSERT INTO live_comments (nama, pesan, is_owner) VALUES (?, ?, ?)");
mysqli_stmt_bind_param($stmt, "ssi", $nama, $pesan, $is_owner);

if (mysqli_stmt_execute($stmt)) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error", "pesan" => "Gagal menyimpan."]);
}

mysqli_stmt_close($stmt);
mysqli_close($conn);
?>