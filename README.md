# DevFolio – Developer Portfolio Generator

DevFolio turns your details, skills, education and projects into a portfolio website.
You choose a template and a color, watch the live preview, and download the result as one HTML file.

**Built with:** React + Vite, PHP 8, MySQL (XAMPP). Everything runs on your own computer.

## 1. Required software

| Software | Version | Download |
| --- | --- | --- |
| XAMPP | with PHP 8.0 or newer | https://www.apachefriends.org |
| Node.js (includes npm) | 20 LTS or newer | https://nodejs.org |
| Visual Studio Code | any | https://code.visualstudio.com |

## 2. Copy the project

Extract the ZIP and move the `devfolio` folder into `C:\xampp\htdocs`. Check that this file exists:

```
C:\xampp\htdocs\devfolio\backend\api\auth\login.php
```

If you see `htdocs\devfolio\devfolio\...`, move the inner folder up one level.

## 3. Start XAMPP

Open the XAMPP Control Panel and press **Start** next to **Apache** and **MySQL**. Both should turn green.

## 4. Import the database

1. Open http://localhost/phpmyadmin
2. Click **Import** in the top menu. You do not need to create a database first.
3. Choose `C:\xampp\htdocs\devfolio\database\devfolio.sql`
4. Click **Import** (or **Go**) at the bottom.

A database called `devfolio` with 5 tables appears on the left.

## 5. Configure the PHP database connection

The settings are in `backend/config/config.php` and already match a normal XAMPP installation:

```php
const DB_HOST = '127.0.0.1';
const DB_PORT = 3306;
const DB_NAME = 'devfolio';
const DB_USER = 'root';
const DB_PASS = '';
```

Change them only if you set a MySQL password or use another port.

**Test it:** open http://localhost/devfolio/backend/api/auth/checkSession.php
You should see `{"user":null}`.

## 6. Install and run the React frontend

Open `C:\xampp\htdocs\devfolio` in VS Code, open **Terminal > New Terminal** and run:

```
cd frontend
npm install
npm run dev
```

`npm install` needs the internet and is only needed the first time.

## 7. Open the application

Go to **http://localhost:5173** and create an account.
Keep the terminal, Apache and MySQL running while you use DevFolio.

## 8. Troubleshooting

| Problem | Solution |
| --- | --- |
| "Cannot reach the server" | Start Apache. Then open the test address from step 5. If it shows 404, the folder is in the wrong place. |
| "Could not connect to the database" | Start MySQL, import the SQL file, and check `backend/config/config.php`. |
| Apache does not start | Another program uses port 80. In XAMPP open **Config > httpd.conf**, change `Listen 80` to `Listen 8080`, and set `VITE_API_URL=http://localhost:8080/devfolio/backend/api` in `frontend/.env`. Restart Apache and `npm run dev`. |
| MySQL uses port 3307 | Set `DB_PORT` to `3307` in `backend/config/config.php`. |
| "Port 5173 is already in use" | Close the other terminal that runs `npm run dev`. The port must stay 5173 because PHP only accepts requests from there. |
| CORS error in the console | Use `http://localhost:5173`, not `http://127.0.0.1:5173`. |
| `npm` is not recognized | Install Node.js, then close and reopen VS Code. |
| "npm.ps1 cannot be loaded" in PowerShell | Use a **Command Prompt** terminal in VS Code (arrow next to the + button). |
| Image does not upload | Use JPG, PNG, WebP or GIF under 2 MB. |
| "Something went wrong on the server" | The exact error is in `C:\xampp\apache\logs\error.log` or `C:\xampp\php\logs\php_error_log`. |

## Project structure

```
devfolio/
├── frontend/src/
│   ├── pages/        One file per page (Landing, Login, Dashboard, Editor ...)
│   ├── components/   Reusable pieces. The editor forms are in components/editor
│   ├── templates/    The three portfolio designs
│   ├── services/     All API calls (Axios)
│   ├── context/      Logged-in user and pop-up messages
│   ├── utils/        Validation, colors and the HTML export
│   └── styles/       CSS files. Colors are at the top of base.css
├── backend/
│   ├── config/       Database settings and helper functions
│   ├── api/          One PHP file per action
│   └── uploads/      Uploaded images
└── database/devfolio.sql
```

## How it works

1. **Request:** a React page calls a function in `services/`, which sends JSON to a PHP file with Axios.
2. **Check:** every PHP file loads `config/bootstrap.php`. `requireLogin()` checks the session and `requirePortfolio()` checks that the portfolio belongs to the user.
3. **Database:** PHP runs a prepared SQL statement and returns JSON.
4. **Templates:** a template is a JavaScript function that takes portfolio data and returns a complete HTML page. The live preview and the downloaded file use the same function, so they always match.
5. **Export:** `utils/exportPortfolio.js` loads the portfolio from MySQL, puts the images inside the HTML and downloads it.

## API

Base address: `http://localhost/devfolio/backend/api`

| Folder | Files and methods |
| --- | --- |
| `auth/` | `register.php` POST, `login.php` POST, `logout.php` POST, `checkSession.php` GET |
| `portfolio/` | `create.php` POST, `get.php` GET (`?id=` for one), `update.php` PUT, `delete.php` DELETE `?id=` |
| `projects/` | `add.php` POST, `get.php` GET `?portfolio_id=`, `update.php` PUT, `delete.php` DELETE `?id=` |
| `skills/` | `add.php` POST, `get.php` GET `?portfolio_id=`, `delete.php` DELETE `?id=` |
| `education/` | `add.php` POST, `get.php` GET `?portfolio_id=`, `update.php` PUT, `delete.php` DELETE `?id=` |
| `uploads/` | `upload.php` POST (form-data), `image.php` GET `?file=` |

Status codes: 200 OK, 201 created, 400 bad request, 401 not logged in, 404 not found or not yours, 405 wrong method, 409 already exists, 413 file too large, 415 wrong file type, 422 invalid fields, 500 server error.

## Things to try changing

- **DevFolio colors:** the variables at the top of `frontend/src/styles/base.css`.
- **A portfolio design:** the CSS inside `frontend/src/templates/minimal.js`.
- **A fourth template:** copy `minimal.js`, add it to `templates/index.js`, then add its id to the `template` ENUM in MySQL and to the template lists in `portfolio/create.php` and `portfolio/update.php`.

## Quick test checklist

- [ ] Register, log out, log in again
- [ ] Create a portfolio, fill in the personal information and press Save
- [ ] Add and remove a skill, an education entry and a project
- [ ] Switch between the three templates and change the color
- [ ] Refresh the page: everything is still there
- [ ] Download the portfolio, stop Apache, and open the HTML file
- [ ] Delete the portfolio
