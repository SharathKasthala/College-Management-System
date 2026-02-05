import { DateTime } from 'luxon'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Department from './department.js'
import Year from './year.js'


export default class College extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare location: string | null // location can be null

  @column()
  declare establishedYear: number | null // establishedYear can be null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  //creating relationship with Department model
  @hasMany(() => Department)
  public departments: HasMany<typeof Department>
  
  //creating relationship with Year model
  @hasMany(() => Year)
  public years: HasMany<typeof Year>
}