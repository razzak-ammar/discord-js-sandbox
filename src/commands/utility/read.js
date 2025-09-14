import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  SlashCommandBuilder
} from 'discord.js';

const data = new SlashCommandBuilder()
  .setName('read')
  .setDescription('Send back something...');

async function execute(interaction) {
  const yes = new ButtonBuilder()
    .setCustomId('yes')
    .setLabel('yes')
    .setStyle(ButtonStyle.Success);

  const no = new ButtonBuilder()
    .setCustomId('no')
    .setLabel('No')
    .setStyle(ButtonStyle.Secondary);

  const row = new ActionRowBuilder().addComponents(yes, no);

  const response = await interaction.reply({
    content: `Do you want to read the latest novel?`,
    components: [row]
  });

  const collectorFilter = (i) => i.user.id === interaction.user.id;

  try {
    const confirmation = await response.awaitMessageComponent({
      filter: collectorFilter,
      time: 60_000
    });

    if (confirmation.customId === 'yes') {
      confirmation.update({ content: 'AYEEE', components: [] });
    } else if (confirmation.customId === 'no') {
      confirmation.update({ content: 'WHYY', components: [] });
    }
  } catch (err) {
    await interaction.editReply({
      content: 'Confirmation not received within 1 minute, cancelling',
      components: []
    });
  }
}
export { data, execute };
