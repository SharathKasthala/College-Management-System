import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'colleges'

  async up() {
  this.schema.createTable(this.tableName, (table) => {
    table.increments('id').primary() // Primary key 
    table.string('name').notNullable()  //no null values allowed
    table.string('location').nullable()
    table.integer('established_year').nullable()
    table.timestamp('created_at')
    table.timestamp('updated_at')
  })
}

  async down() {
    this.schema.dropTable(this.tableName)
  }
}