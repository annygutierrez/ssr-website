import React, { Component } from "react";
import { Carousel } from "antd";
import { withTranslation } from "react-i18next";
import { benefitCustomersImages, customers } from '../../../images';

class Customer extends Component {
  render() {
    const { t } = this.props;

    const benefitsCustomer = t("Benefits.customers.benefits", {
      returnObjects: true
    }).map((benefit, index) => (
      <div
        key={index}
        className="container-card-customer"
        onMouseOver={e => {
          e.currentTarget.firstElementChild.firstElementChild.src = benefitCustomersImages[benefit.iconNameHover];
        }}
        onMouseLeave={e => {
          e.currentTarget.firstElementChild.firstElementChild.src = benefitCustomersImages[benefit.iconName];
        }}
      >
        <div className="icon-customer">
          <img
            src={benefitCustomersImages[benefit.iconName]}
            alt={benefit.iconName}
          />
        </div>
        <p>{benefit.description}</p>
      </div>
    ));

    return (
      <div className="container-section-benefit container-benefit-customer">
        <div className="container-benefit-customer-texts">
          <span className="title-benefit">
            {t("Benefits.customers.title", { framework: "react-i18next" })}
          </span>
          <p className="description-benefit">
            {t("Benefits.customers.description", {
              framework: "react-i18next"
            })}
          </p>
        </div>
        <div className="container-cards-customer">
          {benefitsCustomer}
          <div className="center-image-customers">
            <img
              src={customers}
              alt="customers"
            />
          </div>
        </div>
        <div className="container-carousel">
          <Carousel>{benefitsCustomer}</Carousel>
        </div>
      </div>
    );
  }
}

export default withTranslation("common")(Customer);
