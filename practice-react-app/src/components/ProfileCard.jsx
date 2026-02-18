// Define a ProfileCard functional component that accepts props for name, age, and bio.
// Render the data dynamically using props.

function ProfileCard({name,age,location,bio}) {
    return (
        <div className="profile-card">
            <div className="profile-avatar">
            {name.charAt(0).toUpperCase()}
        </div>
        <h2 className="profile-name">{name}</h2>
        <p className="profile-age">Age: {age}</p>
        <p className="profile-location">Location: {location}</p>
        <p className="profile-bio">{bio}</p>
    </div>
  );
}

export default ProfileCard;