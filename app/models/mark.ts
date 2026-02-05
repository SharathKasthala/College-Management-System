import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Subject from './subject.js'
import Student from './student.js'


export default class Mark extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare subjectId: number
  
  @column()
  declare studentId: number
  
  @column()
  declare marks: number

  @column()
  declare totalMarks: number


  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  //creating relationship with Subject model
  @belongsTo(() => Subject)
  public subject: BelongsTo<typeof Subject>

  //creating relationship with Student model
  @belongsTo(() => Student)
  public student: BelongsTo<typeof Student> 
}