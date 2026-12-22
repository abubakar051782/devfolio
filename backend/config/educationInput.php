<?php
// Checks the education form. Used by education/add.php and education/update.php.
function readEducation(array $data): array
{
    $errors = [];
    $values = [
        'institution' => checkText($data, 'institution', 'Institution', 150, true, $errors),
        'degree' => checkText($data, 'degree', 'Degree', 150, true, $errors),
        'field_of_study' => checkText($data, 'field_of_study', 'Field of study', 150, false, $errors),
        'start_year' => readText($data, 'start_year'),
        'end_year' => readText($data, 'end_year'),
        'description' => checkText($data, 'description', 'Description', 1000, false, $errors),
    ];

    $yearRange = ['options' => ['min_range' => 1950, 'max_range' => 2100]];
    if (!filter_var($values['start_year'], FILTER_VALIDATE_INT, $yearRange)) {
        $errors['start_year'] = 'Enter a year such as 2023.';
    }
    if ($values['end_year'] === '') {
        $values['end_year'] = null; // still studying
    } elseif (!filter_var($values['end_year'], FILTER_VALIDATE_INT, $yearRange)) {
        $errors['end_year'] = 'Enter a year such as 2027, or leave it empty.';
    } elseif ((int) $values['end_year'] < (int) $values['start_year']) {
        $errors['end_year'] = 'End year cannot be before the start year.';
    }
    stopIfInvalid($errors);
    return $values;
}
