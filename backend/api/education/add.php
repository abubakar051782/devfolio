<?php
// POST { portfolio_id, institution, degree, ... } -> adds an education entry
require_once __DIR__ . '/../../config/bootstrap.php';
require_once __DIR__ . '/../../config/educationInput.php';
requireMethod('POST');
$userId = requireLogin();

$data = getJsonBody();
$portfolio = requirePortfolio((int) readText($data, 'portfolio_id'), $userId);
$values = readEducation($data);

$db = getDatabase();
$query = $db->prepare(
    'INSERT INTO education (portfolio_id, institution, degree, field_of_study, start_year, end_year, description)
     VALUES (:portfolio_id, :institution, :degree, :field_of_study, :start_year, :end_year, :description)'
);
$query->execute($values + ['portfolio_id' => $portfolio['id']]);
$education = requireItem('education', (int) $db->lastInsertId(), $userId);
touchPortfolio($portfolio['id']);

sendJson(['message' => 'Education added.', 'education' => $education], 201);
