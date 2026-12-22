<?php
// POST -> ends the session
require_once __DIR__ . '/../../config/bootstrap.php';
requireMethod('POST');

$_SESSION = [];
setcookie(session_name(), '', ['expires' => 1, 'path' => '/', 'httponly' => true, 'samesite' => 'Lax']);
session_destroy();

sendJson(['message' => 'Logged out.']);
