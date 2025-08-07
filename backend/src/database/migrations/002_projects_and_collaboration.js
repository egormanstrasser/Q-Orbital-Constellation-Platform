const { Knex } = require('knex');

/**
 * @param { Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return Promise.all([
    // Projects table
    knex.schema.createTable('projects', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.string('title').notNullable();
      table.text('description');
      table.string('research_domain').notNullable();
      table.uuid('org_id').references('id').inTable('organizations').onDelete('CASCADE');
      table.uuid('grant_id').references('id').inTable('grants').onDelete('SET NULL');
      table.string('status').notNullable().defaultTo('planning');
      table.uuid('created_by').references('id').inTable('users').onDelete('CASCADE');
      table.timestamp('start_date');
      table.timestamp('end_date');
      table.decimal('budget', 15, 2);
      table.timestamps(true, true);
      table.index(['research_domain']);
      table.index(['status']);
      table.index(['org_id']);
    }),

    // Project members
    knex.schema.createTable('project_members', (table) => {
      table.uuid('project_id').references('id').inTable('projects').onDelete('CASCADE');
      table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
      table.string('role').notNullable(); // pi, ra, collaborator, viewer
      table.jsonb('permissions');
      table.text('expertise_contribution');
      table.timestamp('joined_at').defaultTo(knex.fn.now());
      table.primary(['project_id', 'user_id']);
    }),

    // Space projects extension
    knex.schema.createTable('space_projects', (table) => {
      table.uuid('project_id').references('id').inTable('projects').onDelete('CASCADE').primary();
      table.string('mission_type').notNullable();
      table.jsonb('orbital_parameters');
      table.jsonb('satellite_specs');
      table.timestamp('launch_timeline');
    }),

    // Documents table
    knex.schema.createTable('documents', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('project_id').references('id').inTable('projects').onDelete('CASCADE');
      table.string('title').notNullable();
      table.string('type').notNullable(); // proposal, report, presentation, etc.
      table.string('research_domain').notNullable();
      table.string('file_path').notNullable();
      table.jsonb('ai_analysis');
      table.specificType('embedding_vector', 'real[]');
      table.uuid('created_by').references('id').inTable('users').onDelete('CASCADE');
      table.timestamps(true, true);
      table.index(['project_id']);
      table.index(['type']);
      table.index(['research_domain']);
    }),

    // Timeline/milestones table
    knex.schema.createTable('timelines', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('project_id').references('id').inTable('projects').onDelete('CASCADE');
      table.string('milestone_name').notNullable();
      table.text('description');
      table.timestamp('due_date').notNullable();
      table.string('status').notNullable().defaultTo('pending');
      table.uuid('assigned_to').references('id').inTable('users').onDelete('SET NULL');
      table.specificType('dependencies', 'uuid[]');
      table.timestamps(true, true);
      table.index(['project_id']);
      table.index(['due_date']);
      table.index(['status']);
    }),

    // Compliance items table
    knex.schema.createTable('compliance_items', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('project_id').references('id').inTable('projects').onDelete('CASCADE');
      table.string('requirement_type').notNullable();
      table.string('research_domain').notNullable();
      table.text('description').notNullable();
      table.string('status').notNullable().defaultTo('pending');
      table.timestamp('due_date');
      table.timestamps(true, true);
      table.index(['project_id']);
      table.index(['research_domain']);
      table.index(['status']);
    }),

    // Recommendations table
    knex.schema.createTable('recommendations', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
      table.uuid('grant_id').references('id').inTable('grants').onDelete('CASCADE');
      table.decimal('match_score', 3, 2).notNullable(); // 0.00 to 1.00
      table.text('reasoning');
      table.boolean('research_domain_match').notNullable();
      table.timestamp('created_at').defaultTo(knex.fn.now());
      table.index(['user_id']);
      table.index(['grant_id']);
      table.index(['match_score']);
    })
  ]);
};

/**
 * @param { Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return Promise.all([
    knex.schema.dropTableIfExists('recommendations'),
    knex.schema.dropTableIfExists('compliance_items'),
    knex.schema.dropTableIfExists('timelines'),
    knex.schema.dropTableIfExists('documents'),
    knex.schema.dropTableIfExists('space_projects'),
    knex.schema.dropTableIfExists('project_members'),
    knex.schema.dropTableIfExists('projects')
  ]);
};
