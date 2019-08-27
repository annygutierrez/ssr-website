import React, { Component } from "react";
import { withTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import Typed from "react-typed";
import {fondoMytrust} from "../../images/index"


class MyTrust extends Component {
  state = {
    headerTop: true
  };

  render() {
    const { t } = this.props;

    return (
      <div
        style={{
          backgroundImage: `url("${fondoMytrust}")`
        }}
        className="my-trust"
      >
        <div className="content-my-trust">
          <div className="content-text-my-trust">
            <h1 className="center t-white">
              {t("myTrust.title", { framework: "react-i18next" })}
            </h1>
            <Typed
              className="messages-my-trust"
              strings={t("myTrust.benefits", { returnObjects: true })}
              typeSpeed={40}
              backSpeed={20}
              loop
            />
            <span className="t-white center white-link" onClick={this.props.showFormContact}>
              {t("myTrust.contactUs", { framework: "react-i18next" })}
            </span>
          </div>
          <div
            className="circle-icon-down"
            onClick={() => this.props.scrollToSection("Benefits")}
          >
            <FontAwesomeIcon className="iconDown" icon={faChevronDown} />
          </div>
        </div>
      </div>
    );
  }
}

export default withTranslation("common")(MyTrust);
