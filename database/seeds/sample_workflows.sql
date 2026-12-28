-- Seed data for local development and simulator testing
INSERT INTO accounts (id, ig_user_id, handle, account_type, access_token_enc, daily_dm_limit)
VALUES (
  '11111111-1111-1111-1111-111111111111',
  '17841400000000001',
  '@insta_automation',
  'CREATOR',
  'demo_encrypted_token_placeholder',
  1000
)
ON CONFLICT (ig_user_id) DO NOTHING;

INSERT INTO workflows (account_id, name, trigger_type, keyword, dm_message, public_reply, cooldown_seconds)
VALUES
  (
    '11111111-1111-1111-1111-111111111111',
    'Growth Playbook Funnel',
    'COMMENT',
    'GUIDE',
    'Hey! Here is the free Instagram Growth Playbook link you asked for: insta-auto.app/guide',
    'Sent! Check your DM requests.',
    4
  ),
  (
    '11111111-1111-1111-1111-111111111111',
    'Reels Content Calendar',
    'COMMENT',
    'TEMPLATE',
    'Just sent over our 30-day Reels Notion content calendar: insta-auto.app/template',
    'Check your inbox for the Notion link!',
    4
  ),
  (
    '11111111-1111-1111-1111-111111111111',
    'VIP Launch Discount',
    'STORY_REPLY',
    'DISCOUNT',
    'Welcome! Use code CREATOR20 at checkout for 20% off your first 3 months.',
    NULL,
    5
  );
