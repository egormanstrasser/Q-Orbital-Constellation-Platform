const { Knex } = require('knex');

/**
 * @param { Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return Promise.all([
    // Users table
    knex.schema.createTable('users', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.string('email').unique().notNullable();
      table.string('password_hash').notNullable();
      table.string('first_name').notNullable();
      table.string('last_name').notNullable();
      table.string('sso_provider');
      table.string('external_id');
      table.jsonb('profile_data');
      table.timestamps(true, true);
      table.index(['email']);
    }),

    // Organizations table
    knex.schema.createTable('organizations', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.string('name').notNullable();
      table.string('type').notNullable(); // university, research_institute, etc.
      table.string('domain');
      table.specificType('research_domains', 'text[]').notNullable();
      table.jsonb('sso_config');
      table.jsonb('settings');
      table.timestamps(true, true);
      table.index(['type']);
    }),

    // Organization memberships
    knex.schema.createTable('org_memberships', (table) => {
      table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
      table.uuid('org_id').references('id').inTable('organizations').onDelete('CASCADE');
      table.string('role').notNullable(); // admin, pi, ra, collaborator, viewer
      table.jsonb('permissions');
      table.timestamp('joined_at').defaultTo(knex.fn.now());
      table.primary(['user_id', 'org_id']);
    }),

    // Grants table
    knex.schema.createTable('grants', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.string('title').notNullable();
      table.string('agency').notNullable();
      table.string('program').notNullable();
      table.string('research_domain').notNullable();
      table.timestamp('deadline').notNullable();
      table.decimal('funding_amount', 15, 2);
      table.text('requirements');
      table.text('eligibility');
      table.string('status').notNullable().defaultTo('open');
      table.timestamps(true, true);
      table.index(['research_domain']);
      table.index(['deadline']);
      table.index(['agency']);
    }),

    // Research profiles
    knex.schema.createTable('research_profiles', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
      table.specificType('research_domains', 'text[]').notNullable();
      table.specificType('keywords', 'text[]').notNullable();
      table.specificType('expertise_areas', 'text[]').notNullable();
      table.specificType('past_grants', 'text[]');
      table.specificType('publications', 'text[]');
      table.timestamps(true, true);
      table.unique(['user_id']);
    })
  ]);
};

/**
 * @param { Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return Promise.all([
    knex.schema.dropTableIfExists('research_profiles'),
    knex.schema.dropTableIfExists('grants'),
    knex.schema.dropTableIfExists('org_memberships'),
    knex.schema.dropTableIfExists('organizations'),
    knex.schema.dropTableIfExists('users')
  ]);
};
