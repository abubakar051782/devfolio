<?php
// GET -> { user } when logged in, { user: null } when not
require_once __DIR__ . '/../../config/bootstrap.php';
requireMethod('GET');

$user = null;
if (!empty($_SESSION['user_id'])) {
    $query = getDatabase()->prepare('SELECT id, name, email FROM users WHERE id = ?');
    $query->execute([$_SESSION['user_id']]);
    $user = $query->fetch() ?: null;
    if ($user === null) {
        unset($_SESSION['user_id']); // the account no longer exists
    }
}

sendJson(['user' => $user]);
