import Department from '#models/department'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    // Write your database queries inside the run method
    
    //seeding departments by assuming college ids
    await Department.createMany([
      {
        collegeId: 1, // Assuming SICET has id 1
        name: 'Computer Science and Engineering',
        code: 'CSE',
      },
      {
        collegeId: 1,
        name: 'Electronics and Communication Engineering',
        code: 'ECE',
      },
      {
        collegeId: 1,
        name: 'Mechanical Engineering',
        code: 'MECH',
      },
      
    ])
  }
}