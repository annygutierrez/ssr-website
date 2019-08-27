import React, { Component } from "react";
import { withTranslation } from "react-i18next";
import { Icon } from "antd";
import { logoEveris, logoColor } from '../../images';

class Footer extends Component {
  render() {
    const { t } = this.props;
    const menuItems = ["Benefits", "BusinessCases", "Customers", "Resources"];

    return (
      <div
        className="footer-section"
        style={{
          marginBottom: `${
            this.props.isMobile & !this.props.headerTop ? "9vh" : "0"
            }`
        }}
      >
        <div>
          <div className="powered-footer">
            <img
              alt="logo-everis"
              className="logo-everis"
              src={logoColor}
            />
          </div>
          <div className="menu-footer">
            <div className="text-menu-footer">
              {menuItems.map((menuItem, index) => (
                <span
                  key={index}
                  className="menu-footer-item"
                  onClick={() => this.props.scrollToSection(menuItem)}
                >
                  {t(`menu.${menuItem}`, { framework: "react-i18next" })}
                </span>
              ))}
            </div>
          </div>
          <div className="follow-footer">
            <span className="title-footer">
              {t("footer.follow", { framework: "react-i18next" })}
            </span>
            <div className="follow-icons">
              {t("footer.iconsFollow", {
                returnObjects: true
              }).map((icon, index) => (
                <a key={index} href={icon.url} target="_blank" rel="noopener noreferrer">
                  <Icon type={icon.iconName} />
                </a>
              ))}
            </div>
          </div>
          <div className="powered-footer">
            <img
              alt="logo-everis"
              className="logo-everis"
              src={logoEveris}
            />
          </div>
        </div>
        <div className="copyright-section">
          <span>{t("footer.copyright", { framework: "react-i18next" })}</span>
        </div>
      </div>
    );
  }
}

export default withTranslation("common")(Footer);
