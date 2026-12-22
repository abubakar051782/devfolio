<?php
// Uploaded files are named u{userId}_{random}.{ext}
// so we can always tell which user an image belongs to.

const IMAGE_TYPES = [
    'image/jpeg' => 'jpg',
    'image/png' => 'png',
    'image/webp' => 'webp',
    'image/gif' => 'gif',
];

// Checks an image name sent by the browser: empty, or a file this user uploaded.
function checkImage(array $data, string $key, int $userId, array &$errors): string
{
    $name = readText($data, $key);
    if ($name === '') {
        return '';
    }
    if (!preg_match('/^u' . $userId . '_[a-f0-9]{24}\.(jpg|png|webp|gif)$/', $name) || !is_file(UPLOAD_DIR . $name)) {
        $errors[$key] = 'Please upload the image again.';
    }
    return $name;
}

function deleteImage(string $name): void
{
    $path = UPLOAD_DIR . basename($name);
    if ($name !== '' && is_file($path)) {
        unlink($path);
    }
}
