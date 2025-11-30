import { Routes, Route, Link } from 'react-router-dom'
import { LoginPage } from './pages/login'
import { SignupPage } from './pages/signup'
import { useSession, signOut } from './lib/auth'
import { Button } from './components/ui/button'

function HomePage() {
  const { data: session, isPending } = useSession()

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-4">
        <h1 className="text-4xl font-bold">Welcome</h1>
        <p className="text-muted-foreground text-center max-w-md">
          Get started by signing in to your account
        </p>
        <div className="flex gap-4">
          <Link to="/login">
            <Button>Sign in</Button>
          </Link>
          <Link to="/signup">
            <Button variant="outline">Sign up</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-4">
      <h1 className="text-4xl font-bold">Welcome back!</h1>
      <p className="text-muted-foreground">
        Signed in as {session.user.email}
      </p>
      <Button
        variant="outline"
        onClick={() => signOut()}
      >
        Sign out
      </Button>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
    </Routes>
  )
}

export default App
