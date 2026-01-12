// ===============================================
// 🌸 ANIME CHARACTERS API - DISTRIBUTED SYSTEM 🌸
// ===============================================
// Tema: Blue Anime Aesthetic
// Framework: Express.js (Node.js)

const express = require('express');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// In-memory database (simulasi distributed system)
let animeCharacters = [
  {
    id: 1,
    name: "Aoi Mizuki",
    anime: "Blue Archive",
    power: "Water Manipulation",
    level: 85,
    region: "node-1"
  },
  {
    id: 2,
    name: "Kaito Sora",
    anime: "Azure Fantasy",
    power: "Sky Magic",
    level: 92,
    region: "node-2"
  },
  {
    id: 3,
    name: "Umi Nakamura",
    anime: "Deep Blue Chronicles",
    power: "Ocean Control",
    level: 78,
    region: "node-1"
  }
];

let nextId = 4;

// ===============================================
// HELPER FUNCTIONS
// ===============================================

const findCharacterById = (id) => {
  return animeCharacters.find(char => char.id === parseInt(id));
};

const validateCharacter = (character) => {
  const errors = [];
  if (!character.name) errors.push("Name is required");
  if (!character.anime) errors.push("Anime is required");
  if (!character.power) errors.push("Power is required");
  if (character.level && (character.level < 1 || character.level > 100)) {
    errors.push("Level must be between 1 and 100");
  }
  return errors;
};

// ===============================================
// ROUTES - CRUD OPERATIONS
// ===============================================

// 🏠 Home Route
app.get('/', (req, res) => {
  res.json({
    message: "🌸 Welcome to Anime Characters Distributed API 🌸",
    theme: "Blue Anime Aesthetic",
    version: "1.0.0",
    endpoints: {
      "GET /api/characters": "Get all characters",
      "GET /api/characters/:id": "Get character by ID",
      "POST /api/characters": "Create new character",
      "PUT /api/characters/:id": "Update character",
      "DELETE /api/characters/:id": "Delete character",
      "GET /api/stats": "Get system statistics"
    }
  });
});

// 📖 READ - Get all characters
app.get('/api/characters', (req, res) => {
  const { region, minLevel, maxLevel } = req.query;
  
  let filtered = animeCharacters;
  
  if (region) {
    filtered = filtered.filter(char => char.region === region);
  }
  
  if (minLevel) {
    filtered = filtered.filter(char => char.level >= parseInt(minLevel));
  }
  
  if (maxLevel) {
    filtered = filtered.filter(char => char.level <= parseInt(maxLevel));
  }
  
  res.json({
    success: true,
    count: filtered.length,
    data: filtered
  });
});

// 📖 READ - Get character by ID
app.get('/api/characters/:id', (req, res) => {
  const character = findCharacterById(req.params.id);
  
  if (!character) {
    return res.status(404).json({
      success: false,
      message: "Character not found"
    });
  }
  
  res.json({
    success: true,
    data: character
  });
});

// ✏️ CREATE - Add new character
app.post('/api/characters', (req, res) => {
  const { name, anime, power, level, region } = req.body;
  
  const newCharacter = {
    name,
    anime,
    power,
    level: level || 1,
    region: region || "node-1"
  };
  
  const errors = validateCharacter(newCharacter);
  
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      errors: errors
    });
  }
  
  newCharacter.id = nextId++;
  animeCharacters.push(newCharacter);
  
  res.status(201).json({
    success: true,
    message: "Character created successfully",
    data: newCharacter
  });
});

// 🔄 UPDATE - Update character
app.put('/api/characters/:id', (req, res) => {
  const character = findCharacterById(req.params.id);
  
  if (!character) {
    return res.status(404).json({
      success: false,
      message: "Character not found"
    });
  }
  
  const { name, anime, power, level, region } = req.body;
  
  const updatedData = {
    name: name || character.name,
    anime: anime || character.anime,
    power: power || character.power,
    level: level !== undefined ? level : character.level,
    region: region || character.region
  };
  
  const errors = validateCharacter(updatedData);
  
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      errors: errors
    });
  }
  
  Object.assign(character, updatedData);
  
  res.json({
    success: true,
    message: "Character updated successfully",
    data: character
  });
});

// 🗑️ DELETE - Delete character
app.delete('/api/characters/:id', (req, res) => {
  const index = animeCharacters.findIndex(char => char.id === parseInt(req.params.id));
  
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Character not found"
    });
  }
  
  const deletedCharacter = animeCharacters.splice(index, 1)[0];
  
  res.json({
    success: true,
    message: "Character deleted successfully",
    data: deletedCharacter
  });
});

// 📊 STATISTICS - System stats
app.get('/api/stats', (req, res) => {
  const stats = {
    totalCharacters: animeCharacters.length,
    averageLevel: Math.round(
      animeCharacters.reduce((sum, char) => sum + char.level, 0) / animeCharacters.length
    ),
    charactersByRegion: {
      "node-1": animeCharacters.filter(c => c.region === "node-1").length,
      "node-2": animeCharacters.filter(c => c.region === "node-2").length,
    },
    highestLevel: Math.max(...animeCharacters.map(c => c.level)),
    lowestLevel: Math.min(...animeCharacters.map(c => c.level))
  };
  
  res.json({
    success: true,
    data: stats
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found"
  });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════════╗
  ║  🌸 Anime Characters API Running 🌸   ║
  ║  Theme: Blue Anime Aesthetic          ║
  ║  Port: ${PORT}                           ║
  ║  Environment: Distributed System      ║
  ╚════════════════════════════════════════╝
  `);
});

module.exports = app;