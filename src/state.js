const { q } = require('./db');

async function setState(userId, state) {
  await q(
    `INSERT INTO user_states (telegram_id, state) VALUES ($1, $2)
     ON CONFLICT (telegram_id) DO UPDATE SET state = $2, updated_at = NOW()`,
    [userId, JSON.stringify(state)]
  );
}
async function getState(userId) {
  const r = await q(`SELECT state FROM user_states WHERE telegram_id = $1`, [userId]);
  return r.rows[0]?.state || null;
}
async function clearState(userId) {
  await q(`DELETE FROM user_states WHERE telegram_id = $1`, [userId]);
}
module.exports = { setState, getState, clearState };
