import {
  ActionRowBuilder,
  ModalBuilder,
  SlashCommandBuilder,
  TextInputBuilder,
  TextInputStyle
} from 'discord.js';

const data = new SlashCommandBuilder()
  .setName('settings')
  .setDescription('Will return a form for you to modify settings');

async function execute(interaction) {
  const modal = new ModalBuilder()
    .setCustomId('settingsModal')
    .setTitle('Settings');

  // Adding components to modal
  const adminNameInput = new TextInputBuilder()
    .setCustomId('adminNameInput')
    .setLabel("What is the server admin's name?")
    .setStyle(TextInputStyle.Short);

  const serverDescriptionInput = new TextInputBuilder()
    .setCustomId('serverDescriptionInput')
    .setLabel('What is the description of this server?')
    .setStyle(TextInputStyle.Paragraph);

  // Action Row - can only hold ONE text input
  const firstActionRow = new ActionRowBuilder().addComponents(adminNameInput);
  const secondActionRow = new ActionRowBuilder().addComponents(
    serverDescriptionInput
  );

  // Add inputs to the modal
  modal.addComponents(firstActionRow, secondActionRow);

  // Show the modal to the user
  await interaction.showModal(modal);
}

export { data, execute };
