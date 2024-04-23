import default_male_avatar from "../assets/images/default-male-avatar.png";
import default_female_avatar from "../assets/images/default-female-avatar.png";

export const Trip = (props) => {
  const {
    ID,
    DriverId,
    CityDepart,
    CityArrive,
    DepartDate,
    ArriveDate,
    NomberOfPlace,
    Price,
    Description,
    Status,
    Languages,
    PassengerId,
    UserId,
    FirstName,
    LastName,
    Email,
    Password,
    PhoneNumber,
    Sexe,
    Avatar,
    CIN,
    Nationality,
    BirthOfDate,
  } = props.data;

  return (
    <li key={ID} class="trip-list__item">
      <div class="trip-details">
        <div class="trip-info">
          <span class="city-depart">{CityDepart}</span>
          <span class="city-arrive">{CityArrive}</span>
        </div>

        <div class="trip-meta">
          <span class="depart-date">{DepartDate}</span>
          <span class="arrive-date">{ArriveDate}</span>
          <span class="number-of-places">{NomberOfPlace}</span>
          <span class="price">{Price}</span>
          <span class="driver-name">{FirstName}</span>

          <img
            src={
              Avatar
                ? Avatar
                : Sexe === "Femme"
                ? default_female_avatar
                : default_male_avatar
            }
            alt="Logo du site web"
            class="driver-photo"
          />
        </div>
      </div>
    </li>
  );
};
