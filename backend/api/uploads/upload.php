<?php
// POST form-data with an "image" file -> saves it and returns its file name
require_once __DIR__ . '/../../config/bootstrap.php';
requireMethod('POST');
$userId = requireLogin();

$file = $_FILES['image'] ?? null;
$tooLarge = 'The image must be smaller than 2 MB.';
if (!$file || !is_string($file['name'])) {
    sendError('Choose an image to upload.', 400);
}
if ($file['error'] === UPLOAD_ERR_INI_SIZE || $file['error'] === UPLOAD_ERR_FORM_SIZE || $file['size'] > MAX_IMAGE_SIZE) {
    sendError($tooLarge, 413);
}
if ($file['error'] !== UPLOAD_ERR_OK) {
    sendError('The upload failed. Please try again.', 400);
}

// Look at the real file content, not at the name or type the browser sent.
$info = getimagesize($file['tmp_name']);
$extension = $info ? (IMAGE_TYPES[$info['mime']] ?? null) : null;
if (!$extension) {
    sendError('Only JPG, PNG, WebP and GIF images are allowed.', 415);
}

$name = 'u' . $userId . '_' . bin2hex(random_bytes(12)) . '.' . $extension;
if (!move_uploaded_file($file['tmp_name'], UPLOAD_DIR . $name)) {
    sendError('Could not save the image. Check that backend/uploads exists and is writable.', 500);
}

sendJson(['message' => 'Image uploaded.', 'file' => $name], 201);
