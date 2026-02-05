import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'departments'

  async up() {
  this.schema.createTable(this.tableName, (table) => {
    table.increments('id').primary()
    table.integer('college_id').unsigned().references('id').inTable('colleges').onDelete('CASCADE')
    table.string('name').notNullable() // e.g., "Computer Science and Engineering"
    table.string('code').notNullable() // e.g., "CSE", "ECE",etc 
    table.timestamp('created_at')
    table.timestamp('updated_at')
  })
}

  async down() {
    this.schema.dropTable(this.tableName)
  }
}