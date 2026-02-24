#!/usr/bin/env node

// streak - track daily habit streaks
// Usage: streak <command> [args]

const path = require('path');
const fs = require('fs');

const STREAK_FILE = path.join(process.env.HOME || process.env.USERPROFILE, '.streak.json');

function load() {
  try {
    return JSON.parse(fs.readFileSync(STREAK_FILE, 'utf8'));
  } catch {
    return {};
  }
}

function save(data) {
  fs.writeFileSync(STREAK_FILE, JSON.stringify(data, null, 2));
}

function getToday() {
  return new Date().toISOString().split('T')[0];
}

function getYesterday() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
}

const cmd = process.argv[2];
const habit = process.argv[3]?.toLowerCase();

const data = load();

if (cmd === 'add' || cmd === 'check' || cmd === 'done') {
  if (!habit) {
    console.log('Usage: streak add <habit>');
    process.exit(1);
  }
  const today = getToday();
  if (!data[habit]) data[habit] = [];
  if (!data[habit].includes(today)) {
    data[habit].push(today);
    console.log(`✓ Marked "${habit}" done for today`);
  } else {
    console.log(`"${habit}" already marked for today`);
  }
  save(data);
} else if (cmd === 'rm' || cmd === 'remove' || cmd === 'undo') {
  if (!habit) {
    console.log('Usage: streak rm <habit>');
    process.exit(1);
  }
  const today = getToday();
  if (data[habit]) {
    data[habit] = data[habit].filter(d => d !== today);
    console.log(`✓ Removed "${habit}" for today`);
    save(data);
  } else {
    console.log(`"${habit}" not found`);
  }
} else if (cmd === 'list' || cmd === 'ls' || !cmd) {
  console.log('\n📊 Your streaks:\n');
  const today = getToday();
  const yesterday = getYesterday();
  
  const habits = Object.keys(data).sort();
  if (habits.length === 0) {
    console.log('No habits yet. Add one: streak add <habit>');
  }
  
  for (const h of habits) {
    const dates = data[h].sort().reverse();
    const hasToday = dates.includes(today);
    const hasYesterday = dates.includes(yesterday);
    
    // Calculate streak
    let streak = 0;
    let d = new Date();
    while (true) {
      const ds = d.toISOString().split('T')[0];
      if (dates.includes(ds)) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    
    const icon = hasToday ? '🔥' : hasYesterday ? '💤' : '💀';
    console.log(`  ${icon} ${h}: ${streak} day streak (${dates.length} total)`);
  }
  console.log('');
} else if (cmd === 'help') {
  console.log(`
📈 streak - Habit streak tracker

Usage:
  streak add <habit>     Mark habit done for today
  streak rm <habit>     Remove today's mark
  streak list           Show all habits and streaks
  streak help           Show this help

Examples:
  streak add exercise
  streak add reading
  streak list
  streak rm exercise
`);
} else {
  console.log(`Unknown command: ${cmd}`);
  console.log('Run "streak help" for usage');
  process.exit(1);
}
