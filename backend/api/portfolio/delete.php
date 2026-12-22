<?php
// DELETE ?id=5 -> deletes a portfolio
require_once __DIR__ . '/../../config/bootstrap.php';
requireMethod('DELETE');
$userId = requireLogin();

$portfolio = requirePortfolio(getQueryId(), $userId);
$projects = getItems('projects', $portfolio['id']);

// ON DELETE CASCADE also removes its projects, skills and education.
$query = getDatabase()->prepare('DELETE FROM portfolios WHERE id = ?');
$query->execute([$portfolio['id']]);

deleteImage($portfolio['profile_image']);
foreach ($projects as $project) {
    deleteImage($project['image']);
}

sendJson(['message' => 'Portfolio deleted.']);
