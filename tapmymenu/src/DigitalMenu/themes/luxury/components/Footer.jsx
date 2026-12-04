import React from "react";
import PoweredBy from "../../shared/PoweredBy";

export default function Footer({ owner }) {
  const { menu_owner_phone, menu_owner_name } = owner;
  return (
    <footer className="dml-footer">
      <div className="dml-footer-mark" aria-hidden="true" />
      {menu_owner_name ? (
        <p className="dml-footer-line">{menu_owner_name}</p>
      ) : null}
      {menu_owner_phone ? (
        <p className="dml-footer-line dml-footer-phone">
          <a href={`tel:${menu_owner_phone}`}>{menu_owner_phone}</a>
        </p>
      ) : null}
      <PoweredBy />
    </footer>
  );
}
