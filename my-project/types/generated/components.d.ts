import type { Schema, Struct } from '@strapi/strapi';

export interface HeaderButtonHeaderButton extends Struct.ComponentSchema {
  collectionName: 'components_header_button_header_buttons';
  info: {
    displayName: 'header-button';
  };
  attributes: {};
}

export interface HeaderNav extends Struct.ComponentSchema {
  collectionName: 'components_header_navs';
  info: {
    displayName: 'nav';
  };
  attributes: {};
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'header-button.header-button': HeaderButtonHeaderButton;
      'header.nav': HeaderNav;
    }
  }
}
