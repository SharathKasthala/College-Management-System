import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Mark from '../../app/models/mark.js'

export default class extends BaseSeeder {
  async run() {
    await Mark.createMany([
      // Rahul's marks (Student 1)
      {
        studentId: 1,
        subjectId: 1, // Data Structures
        marks: 85,
        totalMarks: 100,
      },
      {
        studentId: 1,
        subjectId: 2, // DBMS
        marks: 90,
        totalMarks: 100,
      },
      // Priya's marks (Student 2)
      {
        studentId: 2,
        subjectId: 1, // Data Structures
        marks: 92,
        totalMarks: 100,
      },
      {
        studentId: 2,
        subjectId: 2, // DBMS
        marks: 88,
        totalMarks: 100,
      },
      // Amit's marks (Student 3)
      {
        studentId: 3,
        subjectId: 1, // Data Structures
        marks: 78,
        totalMarks: 100,
      },
      {
        studentId: 3,
        subjectId: 2, // DBMS
        marks: 82,
        totalMarks: 100,
      },
      // Sneha's marks (Student 4 - ECE)
      {
        studentId: 4,
        subjectId: 3, // Digital Signal Processing
        marks: 89,
        totalMarks: 100,
      },
      {
        studentId: 4,
        subjectId: 4, // Communication Systems
        marks: 94,
        totalMarks: 100,
      },
    ])
  }
}