import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { Client, GatewayIntentBits, Collection, Events } from 'discord.js';
import * as url from 'url';

// __dirname workaround
const __dirname = url.fileURLToPath(new URL('.', import.meta.url));

// Creating a Client
const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// Commands Collection
client.commands = new Collection();

// Dynamically get commands from the commands folder and add them to client.commands

const foldersPath = path.join(__dirname, 'commands');
const commandFolders = fs.readdirSync(foldersPath);

for (const folder of commandFolders) {
  const commandsPath = path.join(foldersPath, folder);
  const commandFiles = fs
    .readdirSync(commandsPath)
    .filter((file) => file.endsWith('.js'));

  for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = await import(filePath);

    if ('data' in command && 'execute' in command) {
      client.commands.set(command.data.name, command);
    } else {
      console.log(
        `Warning! The command at ${filePath} is missing a required field`
      );
    }
  }
}

// Get all the events dynamically
const eventsPath = path.join(__dirname, 'events');
const eventFiles = fs
  .readdirSync(eventsPath)
  .filter((file) => file.endsWith('.js'));

for (const file of eventFiles) {
  const filePath = path.join(eventsPath, file);
  const event = await import(filePath);
  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args));
  } else {
    client.on(event.name, (...args) => event.execute(...args));
  }
}

// Login
client.login(process.env.TOKEN);
