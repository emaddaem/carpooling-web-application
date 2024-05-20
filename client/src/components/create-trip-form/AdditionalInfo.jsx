import React from "react";
import { Info } from "phosphor-react";

export const AdditionalInfo = ({ trip, handleChange }) => {
  return (
    <>
      <div className="createTrip-form-row">
        <div className="createTrip-form-group">
          <label className="createTrip-form-label" htmlFor="Description">
            <span style={{ display: "flex", alignItems: "center" }}>
              <Info size={22} color="#2c38a7" /> &nbsp; Description :
            </span>
          </label>
          <textarea
            id="Description"
            name="Description"
            value={trip.Description}
            onChange={handleChange}
            // required
          />
        </div>
      </div>
    </>
  );
};
