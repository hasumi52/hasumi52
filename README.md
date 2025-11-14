# VocaBalatro

A vocabulary learning game with roguelike deck-building mechanics. Learn words through engaging gameplay inspired by poker and card games.

## Features

### Core Gameplay
- **Roguelike Runs**: 4-5 antes per complete run
- **Three Blind Types**: Small Blind → Big Blind → Boss Blind
- **52-Card Vocabulary Deck**: English words with definitions, synonyms, antonyms, word families, and translations
- **Matching Mechanics**: Match words to definitions, synonyms, antonyms, and more
- **Scoring System**: Chips × Multipliers with combo bonuses

### Progression Systems
- **Joker Cards**: 50+ unique jokers with special effects
- **Shop System**: Buy jokers, booster packs, and vouchers between blinds
- **Boss Blinds**: 15+ unique boss encounters with special constraints
- **Deck Types**: Multiple starting decks with different modifiers

### Learning Tools
- **CSV Import**: Import custom vocabulary sets
- **Difficulty Scaling**: Words rated 1-10 for progressive learning
- **Category Tags**: Organize words by topic (academic, business, test prep, etc.)
- **Word Families**: Learn related words together

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Storage**: IndexedDB (Dexie.js) + localStorage

## Project Structure

```
src/
├── components/          # React components
│   ├── game/           # Game screen components
│   ├── shop/           # Shop screen components
│   ├── menu/           # Menu screens
│   └── ui/             # Reusable UI components
├── core/               # Game logic
│   ├── card.ts         # Card and deck logic
│   ├── scoring.ts      # Scoring calculations
│   ├── blinds.ts       # Blind types and logic
│   ├── jokers.ts       # Joker effects
│   └── game.ts         # Game state machine
├── store/              # Zustand stores
│   ├── gameStore.ts    # Game state
│   ├── deckStore.ts    # Deck management
│   └── settingsStore.ts # User settings
├── utils/              # Utility functions
│   ├── csvImport.ts    # CSV parsing and validation
│   ├── animations.ts   # Animation helpers
│   └── audio.ts        # Sound management
├── assets/             # Static assets
│   ├── graphics/       # SVG components
│   ├── sounds/         # Audio files
│   └── data/           # Default word sets
└── types/              # TypeScript definitions
    └── game.types.ts
```

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## CSV Import Format

Create custom vocabulary decks with this CSV format:

```csv
word,definition,synonym,antonym,word_family,chinese,difficulty,category
ephemeral,lasting a very short time,transient,permanent,ephemera;ephemeron,短暂的,7,academic
ubiquitous,present everywhere,omnipresent,rare,ubiquity;ubiquitously,无处不在的,6,academic
```

**Required Columns:**
- `word`: The English word
- `definition`: Clear definition
- `synonym`: Similar word (can be empty)
- `antonym`: Opposite word (can be empty)
- `word_family`: Related words separated by semicolons (can be empty)
- `chinese`: Chinese translation (can be empty)
- `difficulty`: Integer 1-10
- `category`: Single tag (academic/business/toefl/gre/medical/etc)

**Requirements:**
- Exactly 52 rows (one per card)
- All columns must be present
- Difficulty must be 1-10

## Development Roadmap

### Phase 1 (MVP) ✅
- [x] Core game loop (4 antes, 3 blinds)
- [x] Card matching mechanics
- [x] CSV import with validation
- [x] 20 joker types
- [x] 5 boss blind types
- [x] Basic shop system
- [x] Score calculation
- [x] Save/load game state
- [x] Essential UI and graphics

### Phase 2 (Coming Soon)
- [ ] 50 total jokers
- [ ] 15 boss blinds
- [ ] Tarot, Planet, and Spectral cards
- [ ] Voucher system
- [ ] Multiple deck types
- [ ] Achievement system
- [ ] Statistics tracking

### Phase 3 (Future)
- [ ] Endless mode
- [ ] Daily challenges
- [ ] Deck editor
- [ ] Cloud save sync
- [ ] Mobile apps

## Game Rules

### How to Play
1. **Start a Run**: Choose your starting deck
2. **Draw Cards**: Get 8 cards showing words or their attributes
3. **Make Matches**: Select pairs that match (word ↔ definition, word ↔ synonym, etc.)
4. **Score Points**: Correct matches earn chips, reach the target score
5. **Beat Blinds**: Complete Small → Big → Boss for each ante
6. **Visit Shop**: Buy jokers and upgrades with earned money
7. **Survive 4 Antes**: Make it to the end to win!

### Match Types
- **Definition Match**: Word ↔ Definition
- **Synonym Match**: Word ↔ Synonym
- **Antonym Match**: Word ↔ Antonym
- **Word Family Match**: Word ↔ Related word
- **Chinese Match**: Word ↔ Chinese translation (if enabled)

### Scoring
```
Final Score = Chips × Multiplier

Base: Correct match = 10 chips × word difficulty
Bonuses:
- Consecutive matches: +1 mult per streak
- Rare words (8-10 difficulty): +2 mult
- Special combos: +3 to +5 mult
- Joker effects: Various bonuses
```

## Controls

- **Click**: Select/flip cards
- **Confirm Match**: Attempt to match selected cards
- **Clear**: Deselect cards
- **Skip Blind**: Skip for a tag reward (Small/Big only)
- **Shop**: Navigate shop items
- **Settings**: Adjust volume, animation speed

## License

MIT License

## Credits

Inspired by Balatro by LocalThunk
