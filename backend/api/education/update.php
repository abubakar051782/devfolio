<?php
// PUT { id, institution, degree, ... } -> saves changes to an education entry
require_once __DIR__ . '/../../config/bootstrap.php';
require_once __DIR__ . '/../../config/educationInput.php';
requireMethod('PUT');
$userId = requireLogin();

$data = getJsonBody();
$old = requireItem('education', (int) readText($data, 'id'), $userId);
$values = readEducation($data);

$query = getDatabase()->prepare(
    'UPDATE education SET institution = :institution, degree = :degree, field_of_study = :field_of_study,
        start_year = :start_year, end_year = :end_year, description = :description
     WHERE id = :id'
);
$query->execute($values + ['id' => $old['id']]);
touchPortfolio($old['portfolio_id']);

sendJson(['message' => 'Education saved.', 'education' => requireItem('education', $old['id'], $userId)]);
