<?php
// Returns the logged-in user's profile as JSON.
header('Content-Type: application/json');

require_once __DIR__ . '/db.php';

function get_profile(int $userId): array
{
    $user = find_user($userId);

    return [
        'id'           => $user['id'],
        'display_name' => $user['first_name'] . ' ' . $user['last_name'],
        'email'        => $user['email'],
        'avatar_url'   => $user['avatar_url'],
        'plan'         => $user['plan'],
    ];
}

$userId = (int) ($_GET['id'] ?? 1);
echo json_encode(get_profile($userId));
