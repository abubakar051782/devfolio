<?php
// DELETE ?id=5 -> deletes one education row
require_once __DIR__ . '/../../config/bootstrap.php';
requireMethod('DELETE');
$userId = requireLogin();

$item = requireItem('education', getQueryId(), $userId);
$query = getDatabase()->prepare('DELETE FROM education WHERE id = ?');
$query->execute([$item['id']]);
touchPortfolio($item['portfolio_id']);

sendJson(['message' => 'Education entry deleted.']);
