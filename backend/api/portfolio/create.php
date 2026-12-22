<?php
// POST { title, template } -> creates a portfolio for the logged-in user
require_once __DIR__ . '/../../config/bootstrap.php';
requireMethod('POST');
$userId = requireLogin();

$data = getJsonBody();
$errors = [];
$title = checkText($data, 'title', 'Portfolio name', 100, true, $errors);
$template = readText($data, 'template') ?: 'minimal';
if (!in_array($template, ['minimal', 'modern', 'dark'], true)) {
    $errors['template'] = 'Choose one of the three templates.';
}
stopIfInvalid($errors);

// Each template starts with a color that suits it. The user can change it later.
$colors = ['minimal' => '#0b7a53', 'modern' => '#e0483e', 'dark' => '#7ee787'];

// Start with the name and email from the user's account.
$db = getDatabase();
$query = $db->prepare(
    'INSERT INTO portfolios (user_id, title, full_name, email, bio, template, theme_color)
     SELECT id, ?, name, email, \'\', ?, ? FROM users WHERE id = ?'
);
$query->execute([$title, $template, $colors[$template], $userId]);

$portfolio = requirePortfolio((int) $db->lastInsertId(), $userId);
sendJson(['message' => 'Portfolio created.', 'portfolio' => addDetails($portfolio)], 201);
