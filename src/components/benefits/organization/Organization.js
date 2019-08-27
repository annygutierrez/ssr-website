import React, { Component } from "react";
import { Carousel } from "antd";
import CardOrganization from "./CardOrganization";
import { benefitOrganization } from '../../../images';
import { withTranslation } from "react-i18next";

class Organization extends Component {
  render() {
    const { t } = this.props;

    const cardsOrganization = t("Benefits.organization.benefits", {
      returnObjects: true
    }).map((benefit, index) => (
      <CardOrganization
        key={index}
        icon={benefitOrganization[benefit.iconName]}
        iconName={benefit.iconName}
        title={benefit.title}
        description={benefit.description}
      />
    ));

    return (
      <div className="container-section-benefit container-benefit-column">
        <h2 className="title-benefit">
          {t("Benefits.organization.title", { framework: "react-i18next" })}
        </h2>
        <p className="description-benefit">
          {t("Benefits.organization.description", {
            framework: "react-i18next"
          })}
        </p>
        <div className="container-cards-organization">{cardsOrganization}</div>
        <div className="container-carousel">
          <Carousel>{cardsOrganization}</Carousel>
        </div>
      </div>
    );
  }
}

export default withTranslation("common")(Organization);
