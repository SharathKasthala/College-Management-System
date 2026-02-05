import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'sections'

  async up() {
  this.schema.createTable(this.tableName, (table) => {
    table.increments('id').primary()

    // link to departments table 
    table.integer('department_id').unsigned().references('id').inTable('departments').onDelete('CASCADE')

    // link to years table
    table.integer('year_id').unsigned().references('id').inTable('years').onDelete('CASCADE')
   
    table.string('section').notNullable() // e.g., "Section A", "Section B"
    table.timestamp('created_at')
    table.timestamp('updated_at')
  })
}

  async down() {
    this.schema.dropTable(this.tableName)
  }
}