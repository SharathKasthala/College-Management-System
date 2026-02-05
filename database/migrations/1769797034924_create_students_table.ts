import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'students'

  async up() {
  this.schema.createTable(this.tableName, (table) => {
    table.increments('id').primary()
    table.integer('section_id').unsigned().references('id').inTable('sections').onDelete('CASCADE')
    table.string('name').notNullable() // e.g., "student name"
    table.string('roll_number').notNullable().unique() // e.g., "CSE2024001"
    table.string('email').notNullable().unique() // e.g., "student@123.edu"
    table.integer('age').nullable()
    table.timestamp('created_at')
    table.timestamp('updated_at')
  })
}

  async down() {
    this.schema.dropTable(this.tableName)
  }
}