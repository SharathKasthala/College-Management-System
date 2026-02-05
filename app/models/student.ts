import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, hasMany} from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Section from './section.js'
import Mark from './mark.js'  


export default class Student extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare sectionId: number

  @column()
  declare name: string

  @column()
  declare rollNumber: string //unique roll number
  
  @column()
  declare email: string

  @column()
  declare age: number | null // age can be null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  //creating relationship with Section model
  @belongsTo(() => Section)
  public section: BelongsTo<typeof Section>
  
  //creating relationship with Mark model
  @hasMany(() => Mark)
  public marks: HasMany<typeof Mark>  

}