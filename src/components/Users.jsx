import { useSelector, useDispatch } from "react-redux";
import { addUser, removeUser, setUsers } from "../usersReducer";

function Users() {
  const users = useSelector((state) => state.users.users || []); 
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Users</h3>
      <button
        className="users-btn"
        onClick={() =>
          dispatch(
            addUser({ id: Date.now(), name: "Valeria", email: "valeria@gmail.com" })
          )
        }
      >
        Додати користувача
      </button>

      <button
        className="users-btn"
        onClick={() =>
          dispatch(
            setUsers([
              { id: 1, name: "Anna", email: "anna@mail.com" },
              { id: 2, name: "Oleh", email: "oleh@mail.com" },
              { id: 3, name: "Petro", email: "petro@mail.com" }
            ])
          )
        }
      >
        Завантажити список
      </button>

      <ul>
        {users.map((u) => (
          <li key={u.id}>
            {u.name} — {u.email}{" "}
            <button onClick={() => dispatch(removeUser(u.id))}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Users;
