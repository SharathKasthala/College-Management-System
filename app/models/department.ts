import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import College from './college.js'
import Section from './section.js'
import Subject from './subject.js'


export default class Department extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare collegeId: number
 
  @column()
  declare name: string

  @column()
  declare code: string


  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  //creating relationship with College model
  @belongsTo(() => College)
  public college: BelongsTo<typeof College>

  //creating relationship with Section model
  @hasMany(() => Section)
  public sections: HasMany<typeof Section>

  //creating relationship with Subject model
  @hasMany(() => Subject)
  public subjects: HasMany<typeof Subject>
  

}