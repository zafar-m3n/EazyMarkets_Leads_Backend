module.exports = {
  up: async (queryInterface) => {
    // Setting password_changed_at ends current sessions, so everyone reaches the new password page.
    await queryInterface.sequelize.query(`
      UPDATE users
      SET must_change_password = 1, password_changed_at = UTC_TIMESTAMP()
    `);
  },

  down: async () => {},
};
