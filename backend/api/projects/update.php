<?php
// PUT { id, title, description, ... } -> saves changes to a project
require_once __DIR__ . '/../../config/bootstrap.php';
require_once __DIR__ . '/../../config/projectInput.php';
requireMethod('PUT');
$userId = requireLogin();

$data = getJsonBody();
$old = requireItem('projects', (int) readText($data, 'id'), $userId);
$values = readProject($data, $userId);

$query = getDatabase()->prepare(
    'UPDATE projects SET title = :title, description = :description, technologies = :technologies,
        github_link = :github_link, demo_link = :demo_link, image = :image
     WHERE id = :id'
);
$query->execute($values + ['id' => $old['id']]);
if ($old['image'] !== $values['image']) {
    deleteImage($old['image']);
}
touchPortfolio($old['portfolio_id']);

sendJson(['message' => 'Project saved.', 'project' => requireItem('projects', $old['id'], $userId)]);
