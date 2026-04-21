<?php
// save_message.php
error_reporting(E_ALL);
ini_set('display_errors', 1);

$conn = new mysqli("localhost", "root", "", "portfolio_db");

if ($conn->connect_error) {
    die("Koneksi Database GAGAL: " . $conn->connect_error);
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name    = trim($_POST['name'] ?? '');
    $email   = trim($_POST['email'] ?? '');
    $message = trim($_POST['message'] ?? '');

    if (empty($name) || empty($email) || empty($message)) {
        echo "<script>alert('Semua field harus diisi!'); window.history.back();</script>";
        exit;
    }

    $stmt = $conn->prepare("INSERT INTO messages (name, email, message) VALUES (?, ?, ?)");
    $stmt->bind_param("sss", $name, $email, $message);

    if ($stmt->execute()) {
        echo "<script>
            alert('✅ Pesan berhasil dikirim dan tersimpan di database!');
            window.location.href = 'index.php#contact';
        </script>";
    } else {
        echo "<h2 style='color:red'>ERROR SAAT INSERT DATA:</h2>";
        echo "Error: " . $stmt->error . "<br>";
        echo "SQL State: " . $stmt->sqlstate;
    }

    $stmt->close();
} else {
    echo "Akses tidak diizinkan";
}

$conn->close();
?>