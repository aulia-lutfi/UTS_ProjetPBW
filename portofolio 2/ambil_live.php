<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include 'koneksi.php';

// Ambil komentar terbaru, max 50
$query = "SELECT nama, pesan, is_owner, waktu FROM live_comments ORDER BY waktu ASC LIMIT 50";
$result = mysqli_query($conn, $query);

$data = [];
while ($row = mysqli_fetch_assoc($result)) {
    $data[] = [
        "nama"     => htmlspecialchars($row['nama']),
        "pesan"    => htmlspecialchars($row['pesan']),
        "is_owner" => (int)$row['is_owner'],
        "waktu"    => $row['waktu']
    ];
}

echo json_encode($data);
mysqli_close($conn);
?>