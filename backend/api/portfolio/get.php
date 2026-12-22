<?php
// GET        -> all portfolios of the logged-in user
// GET ?id=5  -> one portfolio
// Both include skills, education and projects.
require_once __DIR__ . '/../../config/bootstrap.php';
requireMethod('GET');
$userId = requireLogin();

if (isset($_GET['id'])) {
    $portfolio = requirePortfolio(getQueryId(), $userId);
    sendJson(['portfolio' => addDetails($portfolio)]);
}

$query = getDatabase()->prepare('SELECT * FROM portfolios WHERE user_id = ? ORDER BY updated_at DESC, id DESC');
$query->execute([$userId]);
sendJson(['portfolios' => array_map('addDetails', $query->fetchAll())]);
