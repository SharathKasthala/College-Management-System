import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'subjects'

  async up() {
  this.schema.createTable(this.tableName, (table) => {
    table.increments('id').primary()
    table.integer('department_id').unsigned().references('id').inTable('departments').onDelete('CASCADE')
    table.integer('year_id').unsigned().references('id').inTable('years').onDelete('CASCADE')
    table.string('name').notNullable() // e.g., "Data Structures"
    table.string('code').notNullable().unique() // e.g., "DS101"
    table.timestamp('created_at')
    table.timestamp('updated_at')
  })
}

  async down() {
    this.schema.dropTable(this.tableName)
  }
}