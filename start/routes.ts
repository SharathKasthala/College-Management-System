import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'

// Import controllers
const AuthController = () => import('#controllers/auth_controller')
const StudentsController = () => import('#controllers/students_controller')
const MarksController = () => import('#controllers/marks_controller')
const AnalyticsController = () => import('#controllers/analytics_controller')

// Public routes (no authentication needed)
router.post('/login', [AuthController, 'login'])

// Protected routes (authentication required)
router
  .group(() => {
    // Auth routes
    router.post('/logout', [AuthController, 'logout'])

    // Student routes
    router.get('/students', [StudentsController, 'index'])          // GET all students (with filters)
    router.get('/students/:id', [StudentsController, 'show'])       // GET specific student
    router.post('/students', [StudentsController, 'store'])         // CREATE student
    router.put('/students/:id', [StudentsController, 'update'])     // UPDATE student
    router.delete('/students/:id', [StudentsController, 'destroy']) // DELETE student

    // Mark routes
    router.get('/marks/:id', [MarksController, 'show'])             // GET specific mark
    router.post('/marks', [MarksController, 'store'])               // CREATE marks
    router.put('/marks/:id', [MarksController, 'update'])           // UPDATE marks
    router.delete('/marks/:id', [MarksController, 'destroy'])       // DELETE marks

    // Analytics routes
    router.get('/analytics/section/:id/count', [AnalyticsController, 'sectionStrength'])
    router.get('/analytics/department/:id/count', [AnalyticsController, 'departmentStrength'])
    router.get('/analytics/year/:id/count', [AnalyticsController, 'yearStrength'])
    router.get('/analytics/student/:id/performance', [AnalyticsController, 'studentPerformance'])
  })
  .use(middleware.auth())  // All routes in this group require authentication