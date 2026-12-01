import { useEffect, useState, type FormEvent } from "react";
import { getMyProfile, updateProfile, type UserProfile } from "../services/profileService";
import { getApiErrorMessage } from "../services/api";

function Profile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [bio, setBio] = useState("");
  const [skills, setSkills] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const applyProfile = (value: UserProfile) => {
    setProfile(value);
    setName(value.name || "");
    setEmail(value.email || "");
    setLocation(value.location || "");
    setBio(value.bio || "");
    setSkills((value.skills || []).join(", "));
  };

  useEffect(() => {
    getMyProfile().then(applyProfile).catch((requestError) => setError(getApiErrorMessage(requestError, "Could not load your profile. Check that the Node API is running."))).finally(() => setLoading(false));
  }, []);

  const saveProfile = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const saved = await updateProfile({
        name,
        email,
        location,
        bio,
        skills: skills.split(",").map((skill) => skill.trim()).filter(Boolean)
      });
      applyProfile(saved);
      setEditing(false);
      setNotice("Profile saved.");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save your profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <section className="page-wrap page-section"><p>Loading your profile…</p></section>;

  return (
    <section className="page-wrap page-section">
      <div className="page-heading"><div><p className="eyebrow">YOUR MEMBER PROFILE</p><h1>My profile</h1><p>Give potential exchange partners a sense of who you are.</p></div>{profile && !editing && <button type="button" onClick={() => setEditing(true)}>Edit profile</button>}</div>
      {notice && <p className="status-message" role="status">{notice}</p>}
      {error && <p className="error-message" role="alert">{error}</p>}
      {editing ? (
        <form onSubmit={saveProfile}>
          <label>Name<input value={name} onChange={(event) => setName(event.target.value)} required /></label>
          <label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
          <label>Location<input value={location} onChange={(event) => setLocation(event.target.value)} /></label>
          <label>About you<textarea value={bio} onChange={(event) => setBio(event.target.value)} placeholder="A short introduction" /></label>
          <label>Skills (comma separated)<input value={skills} onChange={(event) => setSkills(event.target.value)} placeholder="Java, design, tutoring" /></label>
          <div className="form-actions"><button type="submit" disabled={saving}>{saving ? "Saving…" : "Save profile"}</button><button type="button" className="button-muted" onClick={() => { if (profile) applyProfile(profile); setEditing(false); }}>Cancel</button></div>
        </form>
      ) : profile ? (
        <article className="profile-panel">
          <h2>{profile.name || "Local Member"}</h2>
          {profile.email && <p>Email: {profile.email}</p>}
          {profile.location && <p>Location: {profile.location}</p>}
          {profile.bio && <p>{profile.bio}</p>}
          <h3>Skills</h3><p>{profile.skills?.length ? profile.skills.join(", ") : "Add your skills to help people find you."}</p>
          <h3>Reputation</h3><p>Rating: {profile.rating || "New member"} · Completed exchanges: {profile.completedExchanges || 0}</p>
        </article>
      ) : null}
    </section>
  );
}

export default Profile;
