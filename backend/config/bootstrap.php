<?php
// Every API file includes this file first.
// It prepares errors, CORS, the session and the helper functions.

// Never print PHP warnings into the JSON. They go to the PHP error log instead.
ini_set('display_errors', '0');
ini_set('log_errors', '1');
error_reporting(E_ALL);

require_once __DIR__ . '/config.php';
require_once __DIR__ . '/response.php';
require_once __DIR__ . '/database.php';
require_once __DIR__ . '/validation.php';
require_once __DIR__ . '/auth.php';
require_once __DIR__ . '/images.php';

// Any unexpected error becomes a clean JSON response.
set_exception_handler(function (Throwable $error) {
    error_log((string) $error);
    sendError('Something went wrong on the server. Please try again.', 500);
});

// CORS: lets the React app (port 5173) call this API (port 80) with cookies.
header('Access-Control-Allow-Origin: ' . FRONTEND_URL);
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('X-Content-Type-Options: nosniff');

// Browsers send an OPTIONS request first to ask for permission.
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Session cookie: JavaScript cannot read it, other websites cannot send it.
session_name('DEVFOLIO_SESSION');
session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'httponly' => true,
    'samesite' => 'Lax',
]);
session_start();
