<?php
// GET ?file=u1_abc.jpg -> returns an uploaded image.
// Images go through PHP so they get the CORS header. The HTML export
// needs it to copy each image into the downloaded file.
require_once __DIR__ . '/../../config/bootstrap.php';
requireMethod('GET');

$name = is_string($_GET['file'] ?? null) ? $_GET['file'] : '';
$path = UPLOAD_DIR . $name;
if (!preg_match('/^u[0-9]+_[a-f0-9]{24}\.(jpg|png|webp|gif)$/', $name) || !is_file($path)) {
    sendError('Image not found.', 404);
}

session_write_close();
header('Content-Type: ' . array_search(pathinfo($name, PATHINFO_EXTENSION), IMAGE_TYPES, true));
header('Content-Length: ' . filesize($path));
header('Cache-Control: private, max-age=86400');
readfile($path);
