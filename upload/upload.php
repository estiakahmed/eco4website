<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$uploadDir = __DIR__ . '/uploads/';

if (!file_exists($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}

$uploadedUrls = [];

// Detect base URL automatically
$protocol = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? "https" : "http";
$host = $_SERVER['HTTP_HOST'];
$basePath = rtrim(dirname($_SERVER['SCRIPT_NAME']), '/'); // e.g. /eco4/upload
$baseUrl = $protocol . '://' . $host . $basePath;

if (!empty($_FILES['uploadImages']['name'][0])) {
    foreach ($_FILES['uploadImages']['tmp_name'] as $key => $tmpName) {
        $fileName = time() . '_' . preg_replace('/[^A-Za-z0-9_\.-]/', '_', basename($_FILES['uploadImages']['name'][$key]));
        $targetPath = $uploadDir . $fileName;

        if (move_uploaded_file($tmpName, $targetPath)) {
            // Return absolute URL with project path included
            $uploadedUrls[] = $baseUrl . '/uploads/' . $fileName;
        }
    }
}

echo json_encode($uploadedUrls);
exit;
?>
