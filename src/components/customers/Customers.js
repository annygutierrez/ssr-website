import React, { Component } from "react";
import { withTranslation } from "react-i18next";
import { node3, clientsMobile, clients } from '../../images';

class Customers extends Component {
  render() {
    const { t } = this.props;

    return (
      <div>
        <div className="container-customers-section">
          <div className="container-texts-customer-section">
            <img
              src={node3}
              alt="node-3"
            />
            <h2 className="title-section-customers">
              {t("customers.title", { framework: "react-i18next" })}
            </h2>
            <span
              className="subtitle-section-customers underline-primary-color"
              onClick={this.props.showFormContact}
            >
              {t("customers.contactUs", { framework: "react-i18next" })}
            </span>
          </div>
          <img
            alt="clients"
            className="clients-desktop-img"
            src={clients}
          />
          <img
            alt="clients-mobile"
            className="clients-mobile-img"
            src={clientsMobile}
          />
        </div>
      </div>
    );
  }
}

export default withTranslation("common")(Customers);
