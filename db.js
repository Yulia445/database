import dotenv from 'dotenv'
import pg from 'pg';
dotenv.config()

const { Pool } = pg;
const pool = new Pool({
   connectionString: `${process.env.DB_URL}`,
   ssl: {
      rejectUnauthorized: false
   }
});

// Функція для перевірки, чи є рядок числом
function isNumber(value) {
  const converted = Number(value);
  
  if (isNaN(converted) || value.trim() === '') {
    return false; 
  }
  
  return true; 
};

const initializeDatabase = async () => {
   console.log('Initializing cat database...');

   const createTableQuery = `
    CREATE TABLE IF NOT EXISTS cats (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,              
    breed TEXT DEFAULT 'Метис',        
    age_years INTEGER NOT NULL,       
    weight_kg NUMERIC(4, 2),           
    favorite_food TEXT,                
    has_microchip BOOLEAN DEFAULT FALSE, 
    owner_contact TEXT,                
    character_notes TEXT,              
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
  `;
   try {
      await pool.query(createTableQuery);
      console.log('The cat table is ready to go.');
   } catch (error) {
      console.error('Error initializing database:', error.message);
      console.error('Full error:', error);
      throw error;
   }
};
// 2. INSERT — Додавання нового котика
async function addCat(name, age, breed, weight, food, chip, contact, notes) {
   const query = `
        INSERT INTO cats (
            name, age_years, breed, weight_kg, favorite_food, 
            has_microchip, owner_contact, character_notes
        ) 
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8) 
        RETURNING *`;

   const values = [name, age, breed, weight, food, chip, contact, notes];

   try {
      const res = await pool.query(query, values);
      console.log('The cat has been added with all the details:', res.rows[0]);
   } catch (err) {
      console.error('Error:', err.message);
   }

}

// Функція для отримання аргументів у форматі ключ-значення
function getArgv() {
   const args = {};
   for (let i = 3; i < progress.argv.length; i += 2) { {
      const key = progress.argv[i];
      const value = progress.argv[i + 1];
      args[key] = value;
   } 
   return args;
}}

// 3. Рахуємо кількість записів із таким id
async function existsCat(id) {
    const result = await pool.query('SELECT * FROM cats WHERE id = $1', [id]);
    return result.rowCount > 0;
}

// 4. SELECT — Перегляд усіх котиків
async function getAllCats() {
   const res = await pool.query('SELECT id, name, age_years FROM cats');
   console.table(res.rows);
}
// 5. UPDATE — Оновлення даних (наприклад, віку)
async function updateCatAge(id, newAge) {
   const query = 'UPDATE cats SET age_years = $1 WHERE id = $2 RETURNING *';
   const res = await pool.query(query, [newAge, id]);
   console.log('Cat data updated:', res.rows[0]);
}
// 6. DELETE — Видалення котика за ID
async function deleteCat(id) {
   await pool.query('DELETE FROM cats WHERE id = $1', [id]);
   console.log(`The cat with ID ${id} has been removed from the database..`);
}



 (async () => {
    try {
      await initializeDatabase();
      // console.log("Application is running...");

       console.log("Adding new cats...");
       // await addCat('Рижуля', 8, 'Домашня', 4, "Будь який дорогий корм ");


       await getAllCats();
    } catch (err) {
       console.error("Failed to start application:", err);
    } finally {
       // await pool.end()
    }
 })();

//node db.js help
//node db.js list
//node db.js add 
//node db.js update
//node db.js delete





switch(process.argv[2]) {
   
   case "list": {
      await getAllCats();
      break;
   }

   case "add": {
         const argv = getArgv();
       
         const name = argv.name;
         const age = argv.age_years;
         const breed = argv.breed || 'Метис';
         const weight = argv.weight_kg || null;
         const food = argv.favorite_food || null;
         const chip = argv.has_microchip === 'true' ? true : false;
         const contact = argv.owner_contact || null;
         const notes = argv.character_notes || null;

         if (!name) {
            console.log("Error: 'name' is required to add a new cat.");
            break;
         }

         if (!age || !isNumber(age)) {
            console.log("Error: 'age_years' is required and must be a number.");
            break;
         }

         if (!weight_kg || !isNumber(weight_kg)) {
            console.log("Error: 'weight_kg' is required and must be a number.");
            break;
         }

         await addCat(name, age, breed, weight, food, chip, contact, notes);
         console.log("New cat has been added to the database.");

      break;}

   case "update":  {
      const id = process.argv[3];
      const newAge = process.argv[4];

      if (!isNumber(id)) {
         console.log(`Error: '${id}' — is not a number.`);
         break;  
      }
      
      if (!isNumber(newAge)) {
         console.log(`Error: '${newAge}' — is not a number.`);
         break;  
      }

      const catExists = await existsCat(id);
      if(!catExists) {
         console.log(`Cat with ID ${id} not found in the database. Please try another ID.`);
         break;
      }

      await updateCatAge(id, newAge);
      console.log(`Cat with ID ${id} has been updated with new age ${newAge}.`);
      break;
   }
   
   case "delete": {
      const id = process.argv[3];
      if (!isNumber(id)) {
        console.log(`Error: '${id}' — is not a number.`);
        break;  
      }

    const catExists = await existsCat(id);
      if (catExists) {
        await deleteCat(id);
        console.log(`Cat with ID ${id} has been removed.`);
      } else {
        console.log(`Cat with ID ${id} not found in the database. Please try another ID.`);
      }

    break;
}

   
   default: {
      console.log(`Usage:

         node db.js list - khdghjfjhf;  
         node db.js add - pokgfopkhfgpohk; 
         node db.js update - ofkhpgkjh; 
         node db.js delete - [pglkhgfokhfokh.  
             
                  
   All commands: help, list, add, update, delete.
   `);
      break;
   }
}

