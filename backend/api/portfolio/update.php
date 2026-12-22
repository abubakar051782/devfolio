<?php
// PUT { id, title, full_name, ... } -> saves personal info, template and theme
require_once __DIR__ . '/../../config/bootstrap.php';
requireMethod('PUT');
$userId = requireLogin();

$data = getJsonBody();
$old = requirePortfolio((int) readText($data, 'id'), $userId);
$errors = [];

$values = [
    'title' => checkText($data, 'title', 'Portfolio name', 100, true, $errors),
    'full_name' => checkText($data, 'full_name', 'Full name', 100, true, $errors),
    'professional_title' => checkText($data, 'professional_title', 'Professional title', 150, false, $errors),
    'bio' => checkText($data, 'bio', 'About me', 3000, false, $errors),
    'profile_image' => checkImage($data, 'profile_image', $userId, $errors),
    'email' => checkEmail($data, 'email', false, $errors),
    'phone' => checkText($data, 'phone', 'Phone', 30, false, $errors),
    'location' => checkText($data, 'location', 'Location', 100, false, $errors),
    'github' => checkUrl($data, 'github', 'GitHub link', $errors),
    'linkedin' => checkUrl($data, 'linkedin', 'LinkedIn link', $errors),
    'website' => checkUrl($data, 'website', 'Website', $errors),
    'template' => readText($data, 'template'),
    'theme_color' => strtolower(readText($data, 'theme_color')),
];

if ($values['phone'] !== '' && !preg_match('/^[0-9+()\-.\s]{5,30}$/', $values['phone'])) {
    $errors['phone'] = 'Enter a valid phone number.';
}
if (!in_array($values['template'], ['minimal', 'modern', 'dark'], true)) {
    $errors['template'] = 'Choose one of the three templates.';
}
if (!preg_match('/^#[0-9a-f]{6}$/', $values['theme_color'])) {
    $errors['theme_color'] = 'Choose a valid color.';
}
stopIfInvalid($errors);

$query = getDatabase()->prepare(
    'UPDATE portfolios SET
        title = :title, full_name = :full_name, professional_title = :professional_title,
        bio = :bio, profile_image = :profile_image, email = :email, phone = :phone,
        location = :location, github = :github, linkedin = :linkedin, website = :website,
        template = :template, theme_color = :theme_color, updated_at = CURRENT_TIMESTAMP
     WHERE id = :id'
);
$query->execute($values + ['id' => $old['id']]);

// Remove the old picture from the disk when it was replaced.
if ($old['profile_image'] !== $values['profile_image']) {
    deleteImage($old['profile_image']);
}

$portfolio = requirePortfolio($old['id'], $userId);
sendJson(['message' => 'Portfolio saved.', 'portfolio' => addDetails($portfolio)]);
