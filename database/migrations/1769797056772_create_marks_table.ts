import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'marks'

  async up() {
  this.schema.createTable(this.tableName, (table) => {
    table.increments('id').primary()
    table.integer('student_id').unsigned().references('id').inTable('students').onDelete('CASCADE')
    table.integer('subject_id').unsigned().references('id').inTable('subjects').onDelete('CASCADE')
    table.integer('marks').notNullable() // e.g., 85 out of 100
    table.integer('total_marks').notNullable().defaultTo(100) // max marks, default 100
    table.unique(['student_id', 'subject_id']) // A student can only have one mark per subject
    table.timestamp('created_at')
    table.timestamp('updated_at')
  })
}

  async down() {
    this.schema.dropTable(this.tableName)
  }
}