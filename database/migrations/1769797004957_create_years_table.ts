import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'years'

  async up() {
  this.schema.createTable(this.tableName, (table) => {
    table.increments('id').primary()
    table.integer('college_id').unsigned().references('id').inTable('colleges').onDelete('CASCADE') //link to colleges table
    table.integer('year').notNullable() // e.g., 1, 2, 3, 4
    table.timestamp('created_at')
    table.timestamp('updated_at')
  })
}

  async down() {
    this.schema.dropTable(this.tableName)
  }
}