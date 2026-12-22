<?php
// DELETE ?id=5 -> deletes one project row
require_once __DIR__ . '/../../config/bootstrap.php';
requireMethod('DELETE');
$userId = requireLogin();

$item = requireItem('projects', getQueryId(), $userId);
$query = getDatabase()->prepare('DELETE FROM projects WHERE id = ?');
$query->execute([$item['id']]);
deleteImage($item['image']);
touchPortfolio($item['portfolio_id']);

sendJson(['message' => 'Project deleted.']);
