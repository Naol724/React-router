import { useParams } from "react-router-dom";

function User() {
  const { id } = useParams();

  return (
    <div className="page-container">
      <h1>User Page</h1>
      <p>User ID: <strong>{id}</strong></p>
    </div>
  );
}

export default User;
