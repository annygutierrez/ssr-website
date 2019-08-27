import React, { Component } from "react";
import { withTranslation } from "react-i18next";
import { Button } from "antd";

class Page404 extends Component {
  render() {
    const { t } = this.props;

    return (
      <div className="container-error">
        <img
          width="316" height="120"
          className="image-404"
          alt="image-404"
          src={`${window.location.href}assets/images/404-logo.png`}
        />
        <p className="error-title">{t(`page404.title`, { framework: "react-i18next" })}</p>
        <p className="error-subtitle">{t(`page404.subtitle`, { framework: "react-i18next" })}</p>
        <Button
          className="button-error"
          onClick={() => alert('regresar')}
        >
          {t("page404.backButton", { framework: "react-i18next" })}
        </Button>
      </div>
    );
  }
}

export default withTranslation("common")(Page404);
