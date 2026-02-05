import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Department from './department.js'
import Year from './year.js'
import Mark from './mark.js'

export default class Subject extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare departmentId: number

  @column()
  declare yearId: number

  @column()
  declare name: string
  
  @column()
  declare code: string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  //creating relationship with Department model
  @belongsTo(() => Department)
  public department: BelongsTo<typeof Department>
  
  //creating relationship with Year model
  @belongsTo(() => Year)
  public year: BelongsTo<typeof Year>

  //creating relationship with Mark model
  @hasMany(() => Mark)
  public marks: HasMany<typeof Mark>
}