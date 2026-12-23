<?php
// Fake data layer so the example runs without a database.
function find_user(int $id): array
{
    return [
        'id'         => $id,
        'first_name' => 'Asha',
        'last_name'  => 'Rao',
        'email'      => 'asha@example.com',
        'avatar_url' => '/img/avatar.png',
        'plan'       => 'pro',
    ];
}
