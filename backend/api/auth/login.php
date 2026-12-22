<?php
// POST { email, password } -> starts a PHP session
require_once __DIR__ . '/../../config/bootstrap.php';
requireMethod('POST');

$data = getJsonBody();
$errors = [];
$email = strtolower(checkEmail($data, 'email', true, $errors));
$password = is_string($data['password'] ?? null) ? $data['password'] : '';
if ($password === '') {
    $errors['password'] = 'Password is required.';
}
stopIfInvalid($errors);

$query = getDatabase()->prepare('SELECT id, name, email, password FROM users WHERE email = ?');
$query->execute([$email]);
$user = $query->fetch();

// One message for both cases, so nobody can check which emails exist.
if (!$user || !password_verify($password, $user['password'])) {
    sendError('Incorrect email or password.', 401);
}

session_regenerate_id(true); // new session id after login, for safety
$_SESSION['user_id'] = $user['id'];
unset($user['password']);

sendJson(['message' => 'Logged in.', 'user' => $user]);
