import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Simulação de usuários (em produção, isso viria de um backend)
const MOCK_USERS = [
  {
    id: '1',
    name: 'João Silva',
    email: 'joao@poupamoz.com',
    password: '123456',
    avatar: undefined,
  },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Verificar se há usuário salvo no localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('poupamoz-user')
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (error) {
        console.error('Error parsing saved user:', error)
        localStorage.removeItem('poupamoz-user')
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Simular delay de rede
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Verificar credenciais
    const foundUser = MOCK_USERS.find(
      (u) => u.email === email && u.password === password
    )

    if (!foundUser) {
      throw new Error('Email ou senha incorretos')
    }

    const { password: _, ...userWithoutPassword } = foundUser
    setUser(userWithoutPassword)
    localStorage.setItem('poupamoz-user', JSON.stringify(userWithoutPassword))
  }

  const register = async (name: string, email: string, password: string) => {
    // Simular delay de rede
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Verificar se email já existe
    const emailExists = MOCK_USERS.some((u) => u.email === email)
    if (emailExists) {
      throw new Error('Este email já está registrado')
    }

    // Criar novo usuário
    const newUser = {
      id: `user-${Date.now()}`,
      name,
      email,
      avatar: undefined,
    }

    // Adicionar à lista (em produção, isso seria feito no backend)
    MOCK_USERS.push({ ...newUser, password })

    setUser(newUser)
    localStorage.setItem('poupamoz-user', JSON.stringify(newUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('poupamoz-user')
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
