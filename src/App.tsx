import { useEffect, useState } from "react"
import Header from "./components/Header"
import Sidebar from "./components/Sidebar"
import UserCard from "./components/UserCard"
import Counter from "./components/Counter"
import type { User } from "./types/User"
import "./App.css"

function App() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data: User[]) => {
        setUsers(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching users:", error)
        setLoading(false)
      })
  }, [])

  return (
    <div className="app-layout">
      <Header />
      <div className="content-area">
        <Sidebar />

        <main className="main">
          <Counter />

          <h2>Users</h2>

          {loading ? (
            <p>Loading...</p>
          ) : (
            <div className="card-grid">
              {users.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App