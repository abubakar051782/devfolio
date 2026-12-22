<?php
// Checks the project form. Used by projects/add.php and projects/update.php.
function readProject(array $data, int $userId): array
{
    $errors = [];
    $values = [
        'title' => checkText($data, 'title', 'Project title', 150, true, $errors),
        'description' => checkText($data, 'description', 'Description', 2000, true, $errors),
        'technologies' => checkText($data, 'technologies', 'Technologies', 255, false, $errors),
        'github_link' => checkUrl($data, 'github_link', 'GitHub link', $errors),
        'demo_link' => checkUrl($data, 'demo_link', 'Live demo link', $errors),
        'image' => checkImage($data, 'image', $userId, $errors),
    ];
    stopIfInvalid($errors);
    return $values;
}
