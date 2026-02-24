# streak CLI

Track daily habit streaks from your terminal.

## Install

```bash
npm install -g streak
```

## Usage

```bash
# Mark a habit done for today
streak add exercise

# Remove today's mark
streak rm exercise

# View all habits and streaks
streak list

# Show help
streak help
```

## Example Output

```
📊 Your streaks:

  🔥 exercise: 5 day streak (12 total)
  🔥 reading: 3 day streak (8 total)
  💤 meditation: 0 day streak (7 total)
  💀 coding: 0 day streak (3 total)
```

## Icons

- 🔥 = done today (streak active)
- 💤 = done yesterday but not today (streak at risk)
- 💀 = streak broken

## Storage

Data is stored in `~/.streak.json`.

## License

MIT
