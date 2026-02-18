// Create a ProfileContainer functional component.
// Render multiple instances of ProfileCard with different data for each profile.

import ProfileCard from "./ProfileCard";

const profiles = [
    {
        id:1,
        name: "Kristen",
        age: 25,
        location: "Cleveland",
        bio: "Marketing specialist",
    },
    {
        id:2,
        name: "Faith",
        age: 26,
        location: "Columbus",
        bio: "School counselor",
    },
    {
        id:3,
        name: "Grace",
        age: 25,
        location: "St. Louis",
        bio: "Teacher's assistant"
    },
    {
        id:4,
        name: "Macie",
        age: 26,
        location: "St. Louis",
        bio: "Data visualization specialist"
    },
    {
        id:5,
        name: "Hannah",
        age: 25,
        location: "St. Louis",
        bio: "LaunchCode Student"
    },
];

function ProfileContainer() {
    return (
        <div className="profile-container">
            <h1 className="container-heading">User Profiles</h1>
            <div className="cards-wrapper">
                {profiles.map((profile) => (
            <ProfileCard
                key={profile.id}
                name={profile.name}
                age={profile.age}
                location={profile.location}
                bio={profile.bio}
          />
        ))}
      </div>
    </div>
  );
}

export default ProfileContainer;
