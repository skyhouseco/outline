"use strict";

/**
 * When each person last signed in to the MCP with a Microsoft token, for the
 * SkyHouse MCP hub's connections list. Before this the only trace of a
 * connector was mcp_tool_calls, so someone who connected through the hub (it
 * signs in and lists the tools) but had not called a wiki tool did not appear.
 * Keyed on the lower-cased email; the token itself is never stored.
 *
 * @type {import('sequelize-cli').Migration}
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("mcp_connector_seen", {
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        primaryKey: true,
      },
      lastSeenAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("mcp_connector_seen");
  },
};
