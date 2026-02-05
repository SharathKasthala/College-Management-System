import type { HttpContext } from '@adonisjs/core/http'
import Student from '#models/student'

export default class StudentsController {
  /**
   * GET /students
   * Get all students with optional filters
   * Query params: ?dept=CSE&year=2
   */
  async index({ request, response }: HttpContext) {
    // Extract query parameters from URL
    const { dept, year } = request.qs()

    try {
      // Start building the query with related data
      let query = Student.query().preload('section', (sectionQuery) => {
        sectionQuery
          .preload('department', (deptQuery) => {
            deptQuery.preload('college') // Load college through department
          })
          .preload('year')
      })

      // Filter by department if provided
      if (dept) {
        query = query.whereHas('section', (sectionQuery) => {
          sectionQuery.whereHas('department', (deptQuery) => {
            deptQuery.where('code', dept)
          })
        })
      }

      // Filter by year if provided
      if (year) {
        query = query.whereHas('section', (sectionQuery) => {
          sectionQuery.whereHas('year', (yearQuery) => {
            yearQuery.where('year', year)
          })
        })
      }

      // Execute query
      const students = await query

      // student detatils including department college and year
      const formattedStudents = students.map((student) => ({
        id: student.id,
        name: student.name,
        rollNumber: student.rollNumber,
        email: student.email,
        age: student.age,
        college: student.section.department.college.name,
        department: {
          name: student.section.department.name,
          code: student.section.department.code,
        },
        year: student.section.year.year,
        section: student.section.section,
      }))

      return response.ok({ students: formattedStudents })
    } catch (error) {
      return response.badRequest({ 
        message: 'Failed to fetch students', 
        error: error.message 
      })
    }
  }

  // Get a single student by ID with all related data
  /**
   * GET /students/:id
   
   * URL params: /students/1
   */
  async show({ params, response }: HttpContext) {
    try {
      // Find student with related data including college
      const student = await Student.query()
        .where('id', params.id)
        .preload('section', (sectionQuery) => {
          sectionQuery
            .preload('department', (deptQuery) => {
              deptQuery.preload('college')
            })
            .preload('year')
        })
        .firstOrFail()

      // returns student details including department college and year
      return response.ok({
        student: {
          id: student.id,
          name: student.name,
          rollNumber: student.rollNumber,
          email: student.email,
          age: student.age,
          college: student.section.department.college.name,
          department: {
            name: student.section.department.name,
            code: student.section.department.code,
          },
          year: student.section.year.year,
          section: student.section.section,
        },
      })
    } catch (error) {
      //return error if student not found
      return response.notFound({ message: 'Student not found' })
    }
  }

  //  Creating a new student
  /**
   * POST /students
   
   * Body: { sectionId, name, rollNumber, email, age }
   */
  async store({ request, response }: HttpContext) {
    try {
      // Extract data from request
      const data = request.only(['sectionId', 'name', 'rollNumber', 'email', 'age'])
      
      // Create new student
      const student = await Student.create(data)

      // Load related data for clean response
      await student.load('section', (sectionQuery) => {
        sectionQuery
          .preload('department', (deptQuery) => {
            deptQuery.preload('college')
          })
          .preload('year')
      })

      // returns student detaiils after successful creation 
      return response.created({
        message: 'Student created successfully',
        student: {
          id: student.id,
          name: student.name,
          rollNumber: student.rollNumber,
          email: student.email,
          age: student.age,
          college: student.section.department.college.name,
          department: {
            name: student.section.department.name,
            code: student.section.department.code,
          },
          year: student.section.year.year,
          section: student.section.section,
        },
      })
    } catch (error) {
      return response.badRequest({ 
        message: 'Failed to create student', 
        error: error.message 
      })
    }
  }

  //  Update an existing student
  /**
   * PUT /students/:id
  
   * URL params: /students/1
   * Body: { name, email, age, etc. }
   */
  async update({ params, request, response }: HttpContext) {
    try {
      // Find student by id
      const student = await Student.findOrFail(params.id)
      
      // Update fields with new data from request
      const data = request.only(['sectionId', 'name', 'rollNumber', 'email', 'age'])
      student.merge(data)
      await student.save()

      // Load related data 
      await student.load('section', (sectionQuery) => {
        sectionQuery
          .preload('department', (deptQuery) => {
            deptQuery.preload('college')
          })
          .preload('year')
      })

      // returns updated student details
      return response.ok({
        message: 'Student updated successfully',
        student: {
          id: student.id,
          name: student.name,
          rollNumber: student.rollNumber,
          email: student.email,
          age: student.age,
          college: student.section.department.college.name,
          department: {
            name: student.section.department.name,
            code: student.section.department.code,
          },
          year: student.section.year.year,
          section: student.section.section,
        },
      })
    } catch (error) {
      //returns error if update fails
      return response.badRequest({ 
        
        message: 'Failed to update student', 
        error: error.message 
      })
    }
  }

  //Deleting a student by id
  /**
   * DELETE /students/:id
   
   * URL params: /students/1
   */
  async destroy({ params, response }: HttpContext) {
    try {
      // Find and delete
      const student = await Student.findOrFail(params.id)
      await student.delete()

      //returns success message after deletion
      return response.ok({ message: 'Student deleted successfully' })
    } catch (error) {
      return response.badRequest({ 
        //returns error if deletion fails
        message: 'Failed to delete student', 
        error: error.message 
      })
    }
  }
}