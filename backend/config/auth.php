<?php
// Helpers that check who is logged in and what they own.

// Returns the logged-in user's id, or stops with 401.
function requireLogin(): int
{
    if (empty($_SESSION['user_id'])) {
        sendError('Please log in to continue.', 401);
    }
    return (int) $_SESSION['user_id'];
}

// Returns the portfolio only if it belongs to this user, or stops with 404.
// 404 is used so that nobody can find out which ids exist.
function requirePortfolio(int $portfolioId, int $userId): array
{
    $query = getDatabase()->prepare('SELECT * FROM portfolios WHERE id = ? AND user_id = ?');
    $query->execute([$portfolioId, $userId]);
    $portfolio = $query->fetch();
    if (!$portfolio) {
        sendError('Portfolio not found.', 404);
    }
    return $portfolio;
}

// Same idea for a row in projects, skills or education.
// $table is always written by us in the code, never taken from the user.
function requireItem(string $table, int $itemId, int $userId): array
{
    $query = getDatabase()->prepare(
        "SELECT $table.* FROM $table
         JOIN portfolios ON portfolios.id = $table.portfolio_id
         WHERE $table.id = ? AND portfolios.user_id = ?"
    );
    $query->execute([$itemId, $userId]);
    $item = $query->fetch();
    if (!$item) {
        sendError('Item not found.', 404);
    }
    return $item;
}

// Returns all rows of one table for one portfolio.
function getItems(string $table, int $portfolioId): array
{
    $order = $table === 'education' ? 'start_year DESC, id DESC' : 'id ASC';
    $query = getDatabase()->prepare("SELECT * FROM $table WHERE portfolio_id = ? ORDER BY $order");
    $query->execute([$portfolioId]);
    return $query->fetchAll();
}

// Adds skills, education and projects to a portfolio row.
function addDetails(array $portfolio): array
{
    $portfolio['skills'] = getItems('skills', $portfolio['id']);
    $portfolio['education'] = getItems('education', $portfolio['id']);
    $portfolio['projects'] = getItems('projects', $portfolio['id']);
    return $portfolio;
}

// Marks a portfolio as changed when its skills, education or projects change.
function touchPortfolio(int $portfolioId): void
{
    $query = getDatabase()->prepare('UPDATE portfolios SET updated_at = CURRENT_TIMESTAMP WHERE id = ?');
    $query->execute([$portfolioId]);
}
