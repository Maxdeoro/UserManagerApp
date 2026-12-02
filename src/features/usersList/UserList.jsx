import { useDispatch, useSelector } from "react-redux";
import { deleteUser } from "./userListSlice";
import { fetchData } from "./userListSlice";
import { selectUser } from "../userDetails/userDetailsSlice";

function UserList() {

  const users = useSelector((state) => state.userData.users);
  const loading = useSelector((state) => state.userData.loading);
  const error = useSelector((state) => state.userData.error);
  const dispatch = useDispatch();

  return (
    <div className="user-list">
      <h2>User List</h2>

      {/* Кнопка загрузки */}
      <button className="load-btn"
              onClick={() => dispatch(fetchData())}
      >
        Load Users
      </button>

      {loading && <p>Loadind...</p>}
      {error && <p>Error! {error}</p>}

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <span>{user.name} - {user.email}</span>

            <div className="btn-group">
              <button className="select-btn"
                      onClick={() => {
                        dispatch(selectUser(user.id));
                        console.log('clicked');
                      }}
              >
                Select
              </button>

              <button className="delete-btn"
                      onClick={() => {
                        dispatch(deleteUser(user.id));
                      }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
