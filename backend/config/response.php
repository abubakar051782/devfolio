<?php
// Helpers for reading requests and sending JSON responses.

function sendJson(array $data, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

// $fields holds one message per form field, for example ['email' => 'Email is required.']
function sendError(string $message, int $status = 400, array $fields = []): void
{
    sendJson(['message' => $message, 'errors' => (object) $fields], $status);
}

function requireMethod(string $method): void
{
    if ($_SERVER['REQUEST_METHOD'] !== $method) {
        header('Allow: ' . $method . ', OPTIONS');
        sendError("This endpoint only accepts $method requests.", 405);
    }
}

// Reads the JSON body that Axios sends.
function getJsonBody(): array
{
    $data = json_decode(file_get_contents('php://input'), true);
    if (!is_array($data)) {
        sendError('The request must contain valid JSON.', 400);
    }
    return $data;
}

// Reads a positive id such as ?id=5
function getQueryId(string $name = 'id'): int
{
    $id = filter_input(INPUT_GET, $name, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
    if (!$id) {
        sendError("A valid $name is required.", 400);
    }
    return $id;
}
