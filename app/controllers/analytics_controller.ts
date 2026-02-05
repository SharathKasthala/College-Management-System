import type { HttpContext } from '@adonisjs/core/http'
import Section from '#models/section'
import Student from '#models/student'
import Department from '#models/department'
import Year from '#models/year'

export default class AnalyticsController {

  // Get total number of students in a section
  /*
   GET /analytics/section/:id/count
   */
  async sectionStrength({ params, response }: HttpContext) {
    try {
      // Finding the section by ID
      const section = await Section.findOrFail(params.id)
      
      // Loading all students in this section
      await section.load('students')
      
      // Counting the students
      const count = section.students.length

      return response.ok({
        sectionId: section.id,
        section: section.section,
        totalStudents: count,
      })
    } catch (error) {

      // If section not found or any other error occurs
      return response.notFound({ 
        message: 'Section not found',
        error: error.message 
      })
    }
  }

  //Get total number of students in a department
  /**
   * GET /analytics/department/:id/count
   */
  async departmentStrength({ params, response }: HttpContext) {
    try {
      // Finding the department with its sections and students
      const department = await Department.query()
        .where('id', params.id)
        .preload('sections', (sectionsQuery) => {
          // For each section, load its students
          sectionsQuery.preload('students')
        })
        .firstOrFail()

      // Counting total students across all sections in this department
      let totalStudents = 0
      department.sections.forEach((section) => {
        totalStudents += section.students.length
      })

      return response.ok({
        departmentId: department.id,
        departmentName: department.name,
        departmentCode: department.code,
        totalSections: department.sections.length,
        totalStudents: totalStudents,
      })
    } catch (error) {
      return response.notFound({ 
        message: 'Department not found',
        error: error.message 
      })
    }
  }

  //  Get total number of students in a year

  /**
   * GET /analytics/year/:id/count
   */
  async yearStrength({ params, response }: HttpContext) {
    try {
      // Find the year with its sections and students
      const year = await Year.query()
        .where('id', params.id)
        .preload('sections', (sectionsQuery) => {
          // For each section, load its students
          sectionsQuery.preload('students')
        })
        .firstOrFail()

      // Counting total students across all sections in this year
      let totalStudents = 0
      year.sections.forEach((section) => {
        totalStudents += section.students.length
      })

      return response.ok({
        yearId: year.id,
        yearLevel: year.year,
        totalSections: year.sections.length,
        totalStudents: totalStudents,
      })
    } catch (error) {
      return response.notFound({ 
        message: 'Year not found',
        error: error.message 
      })
    }
  }

  /**
   * GET /analytics/student/:id/performance
   * Get student's performance report (all subjects with marks and percentage)
   * URL params: /analytics/student/1/performance
   */
  async studentPerformance({ params, response }: HttpContext) {
    try {
      // Find student with all their marks and subjects
      const student = await Student.query()
        .where('id', params.id)
        .preload('marks', (marksQuery) => {
          // For each mark, also load the subject details
          marksQuery.preload('subject')
        })
        .firstOrFail()

      //performance report to be generated
      const subjects = student.marks.map((mark) => ({
        subjectName: mark.subject.name,
        subjectCode: mark.subject.code,
        marksObtained: mark.marks,
        totalMarks: mark.totalMarks,

        // Calculate percentage for each subject to two decimal places
        percentage: ((mark.marks / mark.totalMarks) * 100).toFixed(2),
      }))

      // Calculate overall percentage across all subjects
      const totalMarksObtained = student.marks.reduce((sum, mark) => sum + mark.marks, 0)
      const totalMaxMarks = student.marks.reduce((sum, mark) => sum + mark.totalMarks, 0)
      const overallPercentage = totalMaxMarks > 0 
        ? ((totalMarksObtained / totalMaxMarks) * 100).toFixed(2) 
        : 0

      return response.ok({
        student: {
          id: student.id,
          name: student.name,
          rollNumber: student.rollNumber,
        },
        subjects: subjects,
        summary: {
          totalMarksObtained: totalMarksObtained,
          totalMaxMarks: totalMaxMarks,
          overallPercentage: overallPercentage + '%',
        },
      })
    } catch (error) {
      return response.notFound({ 
        message: 'Student not found or no marks available',
        error: error.message 
      })
    }
  }
}
