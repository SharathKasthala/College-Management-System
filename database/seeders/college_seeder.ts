import { BaseSeeder } from '@adonisjs/lucid/seeders'
import College from '../../app/models/college.js'

export default class extends BaseSeeder {
  async run() {
    // Writing database queries inside the run method
    await College.createMany([
      {
        name: 'SICET',
        location: 'Sheriguda, Hyderabad',
        establishedYear: 2001,
      },
      /*
      {
        name: 'VNRVJIET',
        location: 'Nadergul, Hyderabad',
        establishedYear: 1995,
      },
      */
    
    ])
  }
}