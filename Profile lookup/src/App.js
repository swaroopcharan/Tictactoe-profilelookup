import React from "react";
import "./App.css";

class UserProfile extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      userId: "",
      user: null,
      loading: false,
      error: null,
    };
  }

  fetchUserData = (userId) => {
    this.setState({ loading: true, user: null, error: null });

    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("User not found");
        }
        return response.json();
      })
      .then((data) => {
        // Validate that a valid user exists (ID 1–10)
        if (!data.id) {
          this.setState({ error: "User not found", loading: false });
        } else {
          this.setState({ user: data, loading: false });
        }
      })
      .catch(() => this.setState({ error: "User not found", loading: false }));
  };

  handleSearch = () => {
    if (!this.state.userId) {
      this.setState({ error: "Please enter a user ID" });
      return;
    }
    this.fetchUserData(this.state.userId);
  };

  render() {
    const { userId, user, loading, error } = this.state;

    return (
      <div className="container">
        <h1>User Profile Lookup</h1>

        <div className="input-container">
          <input
            type="number"
            placeholder="Enter user ID (1–10)"
            value={userId}
            onChange={(e) => this.setState({ userId: e.target.value })}
            min="1"
            max="10"
          />
          <button onClick={this.handleSearch}>Search</button>
        </div>

        {loading && <p className="loading">Loading...</p>}

        {error && <p className="error">Error: {error}</p>}

        {user && !loading && (
          <div className="profile">
            <h2>{user.name}</h2>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Phone:</strong> {user.phone}
            </p>
            <p>
              <strong>Website:</strong> {user.website}
            </p>
          </div>
        )}
      </div>
    );
  }
}

export default UserProfile;
