<?php
// POST { name, email, password, confirm_password } -> creates an account and logs in
require_once __DIR__ . '/../../config/bootstrap.php';
requireMethod('POST');

$data = getJsonBody();
$errors = [];
$name = checkText($data, 'name', 'Name', 100, true, $errors);
$email = strtolower(checkEmail($data, 'email', true, $errors));
$password = is_string($data['password'] ?? null) ? $data['password'] : '';
$confirm = is_string($data['confirm_password'] ?? null) ? $data['confirm_password'] : '';

if (mb_strlen($password) < 8) {
    $errors['password'] = 'Password must be at least 8 characters.';
} elseif (strlen($password) > 72) {
    $errors['password'] = 'Password must be 72 characters or fewer.';
}
if ($password !== $confirm) {
    $errors['confirm_password'] = 'Passwords do not match.';
}
stopIfInvalid($errors);

$db = getDatabase();
try {
    $query = $db->prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)');
    $query->execute([$name, $email, password_hash($password, PASSWORD_DEFAULT)]);
} catch (PDOException $error) {
    // 23000 = the UNIQUE rule on users.email was broken
    if ($error->getCode() === '23000') {
        sendError('This email is already registered.', 409, ['email' => 'This email is already registered. Try logging in.']);
    }
    throw $error;
}

$userId = (int) $db->lastInsertId();
session_regenerate_id(true); // new session id after login, for safety
$_SESSION['user_id'] = $userId;

sendJson([
    'message' => 'Account created.',
    'user' => ['id' => $userId, 'name' => $name, 'email' => $email],
], 201);
