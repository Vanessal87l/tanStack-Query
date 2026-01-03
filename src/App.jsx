import { useState } from "react";
import axios from "axios";
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

function App() {
  const queryClient = useQueryClient();
  const [editId, setEditId] = useState(null);

  const createUser = async (data) => {
    const res = await axios.post(
      "https://jsonplaceholder.typicode.com/posts",
      data
    );
    return res.data;
  };

  const updateUser = async ({ id, data }) => {
    const res = await axios.patch(
      `https://jsonplaceholder.typicode.com/posts/${id}`,
      data
    );
    return res.data;
  };

  const createMutation = useMutation({
    mutationFn: createUser,
    onSuccess: (data) => {
      console.log("POST успешен!", data);
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (error) => {
      console.log("Ошибка POST:", error);
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateUser,
    onSuccess: (data) => {
      console.log("PATCH успешен!", data);
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (error) => {
      console.log("Ошибка PATCH:", error);
    },
  });

  const handleSubmit = () => {
    const userData = { name: "Z777ZZ", age: 27 };

    if (editId) {
      updateMutation.mutate({ id: editId, data: userData });
    } else {
      createMutation.mutate(userData);
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h2>React Query v5 — POST / PATCH</h2>

      <button
        onClick={handleSubmit}
        disabled={
          createMutation.isPending || updateMutation.isPending
        }
        style={{ marginRight: 10, padding: "10px 20px" }}
      >
        {createMutation.isPending || updateMutation.isPending
          ? "Идёт запрос..."
          : editId
            ? "Обновить пользователя"
            : "Создать пользователя"}
      </button>

      <button
        onClick={() => setEditId(1)}
        style={{ padding: "10px 20px" }}
      >
        Редактировать пользователя с id=1
      </button>

      <div style={{ marginTop: 20 }}>
        {createMutation.isSuccess && (
          <p style={{ color: "green" }}>
            POST прошёл успешно
          </p>
        )}

        {updateMutation.isSuccess && (
          <p style={{ color: "blue" }}>
            PATCH прошёл успешно
          </p>
        )}

        {createMutation.isError && (
          <p style={{ color: "red" }}>
            Ошибка POST: {createMutation.error?.message}
          </p>
        )}

        {updateMutation.isError && (
          <p style={{ color: "red" }}>
            Ошибка PATCH: {updateMutation.error?.message}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
