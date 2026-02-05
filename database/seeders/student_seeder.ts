import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Student from '../../app/models/student.js'

export default class extends BaseSeeder {
  async run() {
    await Student.createMany([
      {
        sectionId: 1, // CSE 2nd Year Section A
        name: 'Rahul Sharma',
        rollNumber: 'CSE2023001',
        email: 'rahul@sicet.edu',
        age: 19,
      },
      {
        sectionId: 1, // CSE 2nd Year Section A
        name: 'Priya Reddy',
        rollNumber: 'CSE2023002',
        email: 'priya@sicet.edu',
        age: 20,
      },
      {
        sectionId: 2, // CSE 2nd Year Section B
        name: 'Amit Kumar',
        rollNumber: 'CSE2023003',
        email: 'amit@sicet.edu',
        age: 19,
      },
      {
        sectionId: 3, // ECE 3rd Year Section A
        name: 'Sneha Patel',
        rollNumber: 'ECE2022001',
        email: 'sneha@sicet.edu',
        age: 21,
      },
    ])
  }
}