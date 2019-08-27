import React, { Component } from "react";
import { withTranslation } from "react-i18next";
import { node4, resources } from '../../images';

class Resources extends Component {
  render() {
    const { t } = this.props;

    return (
      <div>
        <div
          className="container-customers-section"
          style={{ background: "#643ee9" }}
        >
          <div className="container-texts-customer-section">
            <img
              src={node4}
              alt="node-4"
            />
            <span
              style={{ color: "white" }}
              className="title-section-customers"
            >
              {t("Resources.title", { framework: "react-i18next" })}
            </span>
            <span className="subtitle-section-customers subtitle-section-resources">
              <a
                href="https://gitlab.com/MyTrust/developer"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("Resources.linkResources", { framework: "react-i18next" })}
              </a>
            </span>
          </div>
          <img
            className="img-section-resources"
            alt="resources"
            src={resources}
          />
        </div>
      </div>
    );
  }
}

export default withTranslation("common")(Resources);
