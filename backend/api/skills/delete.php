<?php
// DELETE ?id=5 -> deletes one skill row
require_once __DIR__ . '/../../config/bootstrap.php';
requireMethod('DELETE');
$userId = requireLogin();

$item = requireItem('skills', getQueryId(), $userId);
$query = getDatabase()->prepare('DELETE FROM skills WHERE id = ?');
$query->execute([$item['id']]);
touchPortfolio($item['portfolio_id']);

sendJson(['message' => 'Skill deleted.']);
