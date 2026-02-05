import type { HttpContext } from '@adonisjs/core/http'
import Mark from '#models/mark'
import Student from '#models/student'
import Subject from '#models/subject'

export default class MarksController {

   //Get a specific mark record by ID
  /**
   * GET /marks/:id
   
   * URL params: /marks/1
   */
  async show({ params, response }: HttpContext) {
    try {
      // Find mark with related student and subject by ID
      const mark = await Mark.query()
        .where('id', params.id)
        .preload('student')
        .preload('subject')
        .firstOrFail()

      // response to get required fields only
      return response.ok({
        mark: {
          id: mark.id,
          student: {
            name: mark.student.name,
            rollNumber: mark.student.rollNumber,
          },
          subject: {
            name: mark.subject.name,
            code: mark.subject.code,
          },
          marks: mark.marks,
          totalMarks: mark.totalMarks,
          percentage: ((mark.marks / mark.totalMarks) * 100).toFixed(2) + '%',
        },
      })
    } catch (error) {
      return response.notFound({
        message: 'Student marks not found',
        error: 'No mark record exists with this ID',
      })
    }
  }

  //Add marks for a student in a subject by student ID and subject ID
  /**
   * POST /marks
   
   * Body: { studentId, subjectId, marks, totalMarks }
   */
  async store({ request, response }: HttpContext) {
    try {
      // Extract data from request body
      const { studentId, subjectId, marks, totalMarks } = request.only([
        'studentId',
        'subjectId',
        'marks',
        'totalMarks',
      ])

      // Validate required fields
      if (!studentId || !subjectId || marks === undefined || !totalMarks) {
        return response.badRequest({
          message: 'Missing required fields',
          error: 'studentId, subjectId, marks, and totalMarks are required',
        })
      }

      // marks should be between 0 and totalMarks
      if (marks < 0 || marks > totalMarks) {
        return response.badRequest({
          message: 'Invalid marks',
          error: `Marks must be between 0 and ${totalMarks}`,
        })
      }

      // Check if student exists
      const studentExists = await Student.find(studentId)
      if (!studentExists) {
        return response.notFound({
          message: 'Student not found',
          error: `No student exists with ID ${studentId}`,
        })
      }

      // Check if subject exists
      const subjectExists = await Subject.find(subjectId)
      if (!subjectExists) {
        return response.notFound({
          message: 'Subject not found',
          error: `No subject exists with ID ${subjectId}`,
        })
      }

      // Check if marks already exist for this student-subject combination
      const existingMark = await Mark.query()
        .where('student_id', studentId)
        .where('subject_id', subjectId)
        .first()

        //if marks already exist, return error

      if (existingMark) {
        return response.badRequest({
          message: 'Marks already exist',
          error: `Marks for this student in this subject already exist (Mark ID: ${existingMark.id})`,
        })
      }

      // Create new mark record
      const mark = await Mark.create({
        studentId,
        subjectId,
        marks,
        totalMarks,
      })

      // Load related student and subject data
      await mark.load('student')
      await mark.load('subject')

      // response to get required fields only
      return response.created({
        message: 'Marks added successfully',
        mark: {
          id: mark.id,
          student: {
            name: mark.student.name,
            rollNumber: mark.student.rollNumber,
          },
          subject: {
            name: mark.subject.name,
            code: mark.subject.code,
          },
          marks: mark.marks,
          totalMarks: mark.totalMarks,
          percentage: ((mark.marks / mark.totalMarks) * 100).toFixed(2) + '%',
        },
      })
    } catch (error) {
      return response.badRequest({
        message: 'Failed to add marks',
        error: error.message,
      })
    }
  }

   // Update marks for a student in a subject by mark ID
  /**
   * PUT /marks/:id
  
   * URL params: /marks/1
   * Body: { marks, totalMarks }
   */
  async update({ params, request, response }: HttpContext) {
    try {
      // Find the mark record to update
      const mark = await Mark.findOrFail(params.id)

      // Get updated data
      const { marks, totalMarks } = request.only(['marks', 'totalMarks'])

      // Validate if at least one field is provided
      if (marks === undefined && !totalMarks) {
        return response.badRequest({
          message: 'No fields to update',
          error: 'Please provide marks or totalMarks to update',
        })
      }

      // If marks is being updated, validate range
      if (marks !== undefined) {
        const maxMarks = totalMarks || mark.totalMarks
        if (marks < 0 || marks > maxMarks) {
          return response.badRequest({
            message: 'Invalid marks',
            error: `Marks must be between 0 and ${maxMarks}`,
          })
        }
      }

      // Update the record
      if (marks !== undefined) mark.marks = marks
      if (totalMarks) mark.totalMarks = totalMarks

      await mark.save()

      // Load related data
      await mark.load('student')
      await mark.load('subject')

      // response to get required fields only
      return response.ok({
        message: 'Marks updated successfully',
        mark: {
          id: mark.id,
          student: {
            name: mark.student.name,
            rollNumber: mark.student.rollNumber,
          },
          subject: {
            name: mark.subject.name,
            code: mark.subject.code,
          },
          marks: mark.marks,
          totalMarks: mark.totalMarks,
          percentage: ((mark.marks / mark.totalMarks) * 100).toFixed(2) + '%',
        },
      })
    } catch (error) {
      if (error.code === 'E_ROW_NOT_FOUND') {
        return response.notFound({
          message: 'Student marks not found',
          error: 'No mark record exists with this ID',
        })
      }
      return response.badRequest({
        message: 'Failed to update marks',
        error: error.message,
      })
    }
  }
 
  // Delete a mark record by ID
  /**
   * DELETE /marks/:id
   
   * URL params: /marks/1
   */
  async destroy({ params, response }: HttpContext) {
    try {
      // Find and delete the mark record
      const mark = await Mark.findOrFail(params.id)
      
      // Store student and subject info before deletion
      await mark.load('student')
      await mark.load('subject')
      
      const studentName = mark.student.name
      const subjectName = mark.subject.name
      
      await mark.delete()

      return response.ok({
        message: 'Mark record deleted successfully',
        deleted: {
          student: studentName,
          subject: subjectName,
        },
      })
    } catch (error) {
      if (error.code === 'E_ROW_NOT_FOUND') {
        return response.notFound({
          message: 'Student marks not found',
          error: 'No mark record exists with this ID',
        })
      }
      return response.badRequest({
        message: 'Failed to delete mark record',
        error: error.message,
      })
    }
  }
}