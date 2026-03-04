Descriptions

# 🐾 Cat Database CLI

A simple Node.js command-line tool to manage a cat registry using PostgreSQL.

## ⚙️ Setup

1. **Install:** `npm install dotenv pg`
2. **Env:** Create a `.env` file with `DB_URL=your_postgresql_connection_string`.


## 🚀 Commands

| Command | Syntax | Description |
| --- | --- | --- |
| **List** | `node db.js list` | View all cats in a table. |
| **Add** | `node db.js add name Barsik age_years 3` | Add a cat (Name/Age required). |
| **Update** | `node db.js update <id> <new_age>` | Update a cat's age by ID. |
| **Delete** | `node db.js delete <id>` | Remove a cat by ID. |


## 🛠 Features

* **Auto-Init:** Creates the `cats` table automatically on startup.
* **Validation:** Ensures IDs and ages are valid numbers.
* **Details:** Tracks breed, weight, food, microchips, and notes.
