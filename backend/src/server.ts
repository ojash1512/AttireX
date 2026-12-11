
import app from './app.js'
import { env } from './config/env.js'

import {
  connectDatabase,
  disconnectDatabase,
} from './config/database.js'

async function startServer(): Promise<void> {
  try {
    await connectDatabase()

    const server = app.listen(env.PORT, () => {
      console.log('\n========================================')
      console.log('       ATTIREX BACKEND SERVER')
      console.log('========================================')
      console.log(`Environment : ${env.NODE_ENV}`)
      console.log(`Server      : http://localhost:${env.PORT}`)
      console.log(`API         : http://localhost:${env.PORT}/api/${env.API_VERSION}`)
      console.log(`Health      : http://localhost:${env.PORT}/api/${env.API_VERSION}/health`)
      console.log('Database    : PostgreSQL connected')
      console.log('========================================\n')
    })

    server.on('error', async (error) => {
      console.error('Server startup failed:', error)

      try {
        await disconnectDatabase()
      } finally {
        process.exit(1)
      }
    })

    let isShuttingDown = false

    function shutdown(signal: string): void {
      if (isShuttingDown) return

      isShuttingDown = true

      console.log(`\n${signal} received. Shutting down...`)

      const timeout = setTimeout(() => {
        console.error('Forced shutdown')
        process.exit(1)
      }, 10000)

      timeout.unref()

      server.close(async (error) => {
        try {
          await disconnectDatabase()

          if (error) {
            throw error
          }

          console.log('Server closed successfully')
          process.exit(0)
        } catch (shutdownError) {
          console.error(shutdownError)
          process.exit(1)
        } finally {
          clearTimeout(timeout)
        }
      })
    }

    process.on('SIGINT', () => shutdown('SIGINT'))
    process.on('SIGTERM', () => shutdown('SIGTERM'))

  } catch (error) {
    console.error('Failed to initialize AttireX backend:', error)

    try {
      await disconnectDatabase()
    } finally {
      process.exit(1)
    }
  }
}

void startServer()
