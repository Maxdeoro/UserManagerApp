import { useDispatch, useSelector } from "react-redux";
import { addUser } from "./userListSlice";

function AddUserForm() {

  const dispatch = useDispatch();
  const logUsers = useSelector((state) => state.userList.users);
  console.log(logUsers);

  return (
    <form className="add-user-form">
      <input type="text" placeholder="Name" />
      <input type="email" placeholder="Email" />
      <button type="submit"
            onClick={(e) => {
              e.preventDefault();
              dispatch(addUser({name: 'John Dow', email: 'jd@jd.com'}));
            }}
      >
        Add User
      </button>
    </form>
  );
}

export default AddUserForm;
