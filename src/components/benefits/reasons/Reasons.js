import React, { Component } from "react";
import { Carousel } from "antd";
import { withTranslation } from "react-i18next";
import { benefitSpecificCases } from "../../../images";
import CardOrganization from "../organization/CardOrganization";

class Reasons extends Component {
  render() {
    const { t } = this.props;

    const cardsReasons = t("Benefits.specificCases.benefits", {
      returnObjects: true
    }).map((reason, index) => (
      <CardOrganization
        key={index}
        iconName={reason.iconName}
        icon={benefitSpecificCases[reason.iconName]}
        description={reason.description}
    />
    ));

    return (
      <div className="container-section-benefit container-benefit-column">
        <div className='container-cards-organization'>
          {cardsReasons}
        </div>
        <div className='container-carousel'>
          <Carousel>
            {cardsReasons}
          </Carousel>
        </div>
      </div>
    );
  }
}

export default withTranslation("common")(Reasons);