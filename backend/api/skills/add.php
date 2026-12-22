<?php
// POST { portfolio_id, skill_name } -> adds a skill
require_once __DIR__ . '/../../config/bootstrap.php';
requireMethod('POST');
$userId = requireLogin();

$data = getJsonBody();
$portfolio = requirePortfolio((int) readText($data, 'portfolio_id'), $userId);
$errors = [];
$name = checkText($data, 'skill_name', 'Skill', 50, true, $errors);
stopIfInvalid($errors);

$db = getDatabase();
try {
    $query = $db->prepare('INSERT INTO skills (portfolio_id, skill_name) VALUES (?, ?)');
    $query->execute([$portfolio['id'], $name]);
} catch (PDOException $error) {
    // 23000 = the UNIQUE rule on (portfolio_id, skill_name) was broken
    if ($error->getCode() === '23000') {
        sendError("$name is already in your skills.", 409, ['skill_name' => "$name is already in your skills."]);
    }
    throw $error;
}
$skill = requireItem('skills', (int) $db->lastInsertId(), $userId);
touchPortfolio($portfolio['id']);

sendJson(['message' => 'Skill added.', 'skill' => $skill], 201);
