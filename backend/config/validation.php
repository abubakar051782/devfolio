<?php
// Helpers that clean and check user input.
// Each check adds a message to $errors when something is wrong.

function readText(array $data, string $key): string
{
    $value = $data[$key] ?? '';
    return is_string($value) || is_numeric($value) ? trim((string) $value) : '';
}

function checkText(array $data, string $key, string $label, int $max, bool $required, array &$errors): string
{
    $value = readText($data, $key);
    if ($required && $value === '') {
        $errors[$key] = "$label is required.";
    } elseif (mb_strlen($value) > $max) {
        $errors[$key] = "$label must be $max characters or fewer.";
    }
    return $value;
}

function checkEmail(array $data, string $key, bool $required, array &$errors): string
{
    $value = checkText($data, $key, 'Email', 150, $required, $errors);
    if ($value !== '' && !filter_var($value, FILTER_VALIDATE_EMAIL)) {
        $errors[$key] = 'Enter a valid email address.';
    }
    return $value;
}

// Accepts "github.com/ali" as well as "https://github.com/ali".
function checkUrl(array $data, string $key, string $label, array &$errors): string
{
    $value = readText($data, $key);
    if ($value === '') {
        return '';
    }
    if (!preg_match('#^[a-z][a-z0-9+.-]*:#i', $value)) {
        $value = 'https://' . $value;
    }
    $isWebLink = preg_match('#^https?://[^\s/]+\.[^\s]+$#i', $value) || preg_match('#^https?://localhost#i', $value);
    if (!$isWebLink || !filter_var($value, FILTER_VALIDATE_URL)) {
        $errors[$key] = "$label must be a valid web address.";
    } elseif (strlen($value) > 255) {
        $errors[$key] = "$label must be 255 characters or fewer.";
    }
    return $value;
}

function stopIfInvalid(array $errors): void
{
    if ($errors) {
        sendError('Please fix the highlighted fields.', 422, $errors);
    }
}
