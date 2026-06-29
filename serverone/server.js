const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const fs = require('fs').promises;
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json()); // Allows us to read JSON data from React

const USERS_FILE = path.join(__dirname, 'users.json');

// Helper function to read the existing file
async function readUsersFile() {
  try {
    const data = await fs.readFile(USERS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // If the file doesn't exist yet, return an empty array
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

app.post('/api/save-user', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // 1. Hash the password
    // '10' is the salt rounds. Higher is more secure but slower to compute.
    const hashedPassword = await bcrypt.hash(password, 10);

    // 2. Prepare the new user record
    const newUser = {
      id: Date.now().toString(),
      email: email,
      passwordHash: hashedPassword,
      createdAt: new Date().toISOString()
    };

    // 3. Read existing users, add the new one, and save back to the file
    const users = await readUsersFile();
    users.push(newUser);
    
    // Write the file beautifully formatted with 2 spaces
    await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));

    res.status(200).json({ message: 'User securely saved!' });

  } catch (error) {
    console.error('Error saving user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Secure backend running on http://localhost:${PORT}`);
});