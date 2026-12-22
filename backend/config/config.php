<?php
// Change these values if your XAMPP setup is different.

const DB_HOST = '127.0.0.1';
const DB_PORT = 3306;          // Use 3307 if you changed the MySQL port in XAMPP
const DB_NAME = 'devfolio';
const DB_USER = 'root';
const DB_PASS = '';            // XAMPP's default root password is empty

// The React app is the only website allowed to call this API.
const FRONTEND_URL = 'http://localhost:5173';

const UPLOAD_DIR = __DIR__ . '/../uploads/';
const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2 MB
