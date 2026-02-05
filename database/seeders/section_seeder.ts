import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Section from '../../app/models/section.js'

export default class extends BaseSeeder {
  async run() {
    await Section.createMany([
      {
        departmentId: 1, // CSE
        yearId: 2, // 2nd Year
        section: 'A',
      },
      {
        departmentId: 1, // CSE
        yearId: 2, // 2nd Year
        section: 'B',
      },
      {
        departmentId: 2, // ECE
        yearId: 3, // 3rd Year
        section: 'A',
      },
    ])
  }
}
  