import "./Profile.css";
import user from "../../../images/user.jpg";

function Profile() {
    return (
        <div className="traveler-profile site__section">
          <img className="traveler-profile__image" src={user} alt="Avatar" />
          <div className="traveler-profile__details">
            <h1 className="traveler-profile__name" id="h1temporal">Jacobo Puente</h1>
            <button
              aria-label="Edit traveler profile"
              className="traveler-profile__edit-btn"
              type="button"
            ></button>
            <p className="traveler-profile__bio">PhD in Information Technology</p>
          </div>
          <button
            aria-label="Add new place"
            className="traveler-profile__add-place-btn"
            type="button"
          ></button>
        </div>
    );
};

export default Profile;