import { useQuery } from "@tanstack/react-query"
import api from "./axios";

function App() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await api.get("/users")
      return res.data;
    }
  });
  if (isLoading) return <p>....Loading....</p>
  if (error) return <p>Errors..</p>

  return (
    <ul>
      {data.map((u) => (
        <li key={u.id}>
          {u.name}
        </li>
      ))}
    </ul>
  )
}

export default App;
