export interface AuthResult {
  token: string
  username: string
}

const DEMO_USERNAME = 'demo'
const DEMO_PASSWORD = 'movies123'

export function loginRequest(username: string, password: string): Promise<AuthResult> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
        resolve({ token: `fake-token-${Date.now()}`, username })
      } else {
        reject(new Error('Incorrect username or password.'))
      }
    }, 500)
  })
}