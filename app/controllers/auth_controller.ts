import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'

export default class AuthController {
  // Login method for user authentication(admin)
  async login({ request, response }: HttpContext) {
    const { email, password } = request.only(['email', 'password'])

    

    try {
      // Verify user credentials
      const user = await User.verifyCredentials(email, password)
      
      // Generating bearer token for the user
      const token = await User.accessTokens.create(user)

      return response.ok({
        message: 'Login successful',
        token: token,
        user: {
          id: user.id,
          email: user.email,
          fullName: user.fullName,
        },
      })
    } catch (error) {
      return response.unauthorized({
        message: 'Invalid credentials',
      })
    }
  }
async logout({ auth, response }: HttpContext) {
    try {
      // Authenticate the user using the api guard
      const user = await auth.authenticateUsing(['api'])
      
      // Delete the current token to log the user out
      await User.accessTokens.delete(user, user.currentAccessToken.identifier)

      return response.ok({ message: 'Logged out successfully' })
    } catch (error) {
      return response.unauthorized({ 
        message: 'Unauthorized',
        error: error.message 
      })
    }
  }
}
