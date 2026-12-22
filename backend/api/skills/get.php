<?php
// GET ?portfolio_id=5 -> all skills of one portfolio
require_once __DIR__ . '/../../config/bootstrap.php';
requireMethod('GET');
$userId = requireLogin();

$portfolio = requirePortfolio(getQueryId('portfolio_id'), $userId);
sendJson(['skills' => getItems('skills', $portfolio['id'])]);
