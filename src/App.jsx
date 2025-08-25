import { useState } from 'react';
import './App.css';

const App = () => {
  const [search, setSearch] = useState('');
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchProfile = async () => {
    if (!search) return;

    setLoading(true);
    setErrorMsg('');
    setProfile(null);

    try {
      const response = await fetch(`https://api.github.com/users/${search}`);
      const data = await response.json();

      if (response.ok) {
        setProfile(data);
      } else {
        setErrorMsg(data.message || 'User not found');
      }
    } catch (error) {
      setErrorMsg('Something went wrong. Try again later.');
    } finally {
      setLoading(false);
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      fetchProfile();
    }
  }

  return (
    <div className="container app-container">
      <h1 className="title">GitHub Profile Finder</h1>

      <div className="search-box">
        <input
          type="text"
          className="form-control"
          placeholder="Search GitHub username..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyUp={handleKeyPress}
        />
        <button className="btn btn-primary mt-3" onClick={fetchProfile}>
          Search
        </button>
      </div>

      <div className="result-area">
        {loading && <div className="loader"></div>}

        {errorMsg && (
          <div className="error-message">
            <img
              src="https://www.datocms-assets.com/21211/1602248694-github-img.jpg?auto=format&w=807"
              alt="Error"
              className="error-image"
            />
            <h3 className="text-danger">{errorMsg}</h3>
          </div>
        )}

        {profile && (
          <div className="profile-card">
            <img src={profile.avatar_url} alt="Avatar" className="avatar" />
            <h2>{profile.name || profile.login}</h2>
            <p>{profile.bio}</p>
            <ul>
              <li><strong>Followers:</strong> {profile.followers}</li>
              <li><strong>Following:</strong> {profile.following}</li>
              <li><strong>Public Repos:</strong> {profile.public_repos}</li>
              <li><strong>Location:</strong> {profile.location || 'Not available'}</li>
            </ul>
            <a href={profile.html_url} target="_blank" rel="noreferrer" className="btn btn-dark">
              View Profile
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

export default App;