import React from "react";
import PoweredBy from "../../shared/PoweredBy";

export default function Footer({ owner }) {
  const { menu_owner_phone, menu_owner_name } = owner;
  return (
    <footer className="dmm-footer">
      {menu_owner_name ? <p>{menu_owner_name}</p> : null}
      {menu_owner_phone ? (
        <p>
          <a href={`tel:${menu_owner_phone}`}>{menu_owner_phone}</a>
        </p>
      ) : null}
      <PoweredBy />
    </footer>
  );
}
