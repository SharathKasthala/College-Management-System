import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Subject from '../../app/models/subject.js'

export default class extends BaseSeeder {
  async run() {
    await Subject.createMany([
      // CSE Subjects
      {
        departmentId: 1, // CSE
        yearId: 2, // 2nd Year
        name: 'Data Structures',
        code: 'CS201',
      },
      {
        departmentId: 1, // CSE
        yearId: 2, // 2nd Year
        name: 'Database Management Systems',
        code: 'CS202',
      },
      // ECE Subjects
      {
        departmentId: 2, // ECE
        yearId: 3, // 3rd Year
        name: 'Digital Signal Processing',
        code: 'EC301',
      },
      {
        departmentId: 2, // ECE
        yearId: 3, // 3rd Year
        name: 'Communication Systems',
        code: 'EC302',
      },
    ])
  }
}