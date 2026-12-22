<?php
// GET ?portfolio_id=5 -> all projects of one portfolio
require_once __DIR__ . '/../../config/bootstrap.php';
requireMethod('GET');
$userId = requireLogin();

$portfolio = requirePortfolio(getQueryId('portfolio_id'), $userId);
sendJson(['projects' => getItems('projects', $portfolio['id'])]);
