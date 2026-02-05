import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, hasMany} from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import College from './college.js'
import Section from './section.js'



export default class Year extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare collegeId: number
  
  @column()
  declare year: number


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


}