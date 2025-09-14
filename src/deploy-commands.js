import 'dotenv/config';
import { REST, Routes } from 'discord.js';
import fs from 'fs';
import path from 'path';
import * as url from 'url';

const commands = [];
const __dirname = url.fileURLToPath(new URL('.', import.meta.url));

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
      commands.push(command.data.toJSON());
    } else {
      console.log(
        `Warning! The command at ${filePath} is missing a required field`
      );
    }
  }
}

// Construct a instance of the REST module
const rest = new REST().setToken(process.env.TOKEN);

const deploy = async () => {
  try {
    console.log(
      `Started refreshing ${commands.length} application (/) commands`
    );

    // Then this method is used to fully refresh all commands in the guild with the current set
    // This will only put your commands into the specific guild
    const data = await rest.put(
      Routes.applicationGuildCommands(
        process.env.CLIENT_ID,
        process.env.GUILD_ID
      ),
      { body: commands }
    );
    console.log(
      `Successfully reloaded ${data.length} application (/) commands`
    );
  } catch (error) {
    console.error(error);
  }
};

deploy();
