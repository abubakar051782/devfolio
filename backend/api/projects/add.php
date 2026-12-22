<?php
// POST { portfolio_id, title, description, ... } -> adds a project
require_once __DIR__ . '/../../config/bootstrap.php';
require_once __DIR__ . '/../../config/projectInput.php';
requireMethod('POST');
$userId = requireLogin();

$data = getJsonBody();
$portfolio = requirePortfolio((int) readText($data, 'portfolio_id'), $userId);
$values = readProject($data, $userId);

$db = getDatabase();
$query = $db->prepare(
    'INSERT INTO projects (portfolio_id, title, description, technologies, github_link, demo_link, image)
     VALUES (:portfolio_id, :title, :description, :technologies, :github_link, :demo_link, :image)'
);
$query->execute($values + ['portfolio_id' => $portfolio['id']]);
$project = requireItem('projects', (int) $db->lastInsertId(), $userId);
touchPortfolio($portfolio['id']);

sendJson(['message' => 'Project added.', 'project' => $project], 201);
