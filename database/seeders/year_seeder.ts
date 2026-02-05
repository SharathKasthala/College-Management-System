import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Year from '../../app/models/year.js'

export default class extends BaseSeeder {
  async run() {
    await Year.createMany([
      {
        collegeId: 1, // SICET
        year: 1,
      },
      {
        collegeId: 1,
        year: 2,
      },
      {
        collegeId: 1,
        year: 3,
      },
      {
        collegeId: 1,
        year: 4,
      },
    ])
  }
}