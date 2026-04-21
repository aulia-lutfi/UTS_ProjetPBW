<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include 'koneksi.php';

$query = "SELECT * FROM comments ORDER BY tanggal DESC";
$result = mysqli_query($conn, $query);

$komentar = [];
while ($row = mysqli_fetch_assoc($result)) {
    $komentar[] = [
        "nama"    => htmlspecialchars($row['nama']),
        "pesan"   => htmlspecialchars($row['pesan']),
        "tanggal" => $row['tanggal']
    ];
}

echo json_encode($komentar);
mysqli_close($conn);
?>