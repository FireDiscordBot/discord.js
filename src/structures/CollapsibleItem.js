'use strict';

const BaseMessageComponentV2 = require('./BaseMessageComponentV2');
const { RangeError } = require('../errors');
const Util = require('../util/Util');

/**
 * Represents a collapsible item, to be used within a collapsible component.
 */
class CollapsibleItem {
  /**
   * Components that can be placed in a collapsible item
   * * MessageActionRow
   * * SectionComponent
   * * TextDisplayComponent
   * * MediaGalleryComponent
   * * FileComponent
   * * SeparatorComponent
   * @typedef {
   * MessageActionRow |
   * SectionComponent |
   * TextDisplayComponent |
   * MediaGalleryComponent |
   * FileComponent |
   * SeparatorComponent
   * } CollapsibleItemChildComponents
   */

  /**
   * Options for components that can be placed in a collapsible item
   * * MessageActionRowOptions
   * * SectionComponentOptions
   * * TextDisplayComponentOptions
   * * MediaGalleryComponentOptions
   * * FileComponentOptions
   * * SeparatorComponentOptions
   * @typedef {
   * MessageActionRowOptions |
   * SectionComponentOptions |
   * TextDisplayComponentOptions |
   * MediaGalleryComponentOptions |
   * FileComponentOptions |
   * SeparatorComponentOptions
   * } CollapsibleItemChildComponentOptions
   */

  /**
   * Data that can be resolved into components that can be placed in a collapsible item
   * * CollapsibleItemChildComponents
   * * CollapsibleItemChildComponentOptions
   * @typedef {
   * CollapsibleItemChildComponents |
   * CollapsibleItemChildComponentOptions
   * } CollapsibleItemChildComponentResolvable
   */

  /**
   * @typedef {Object} CollapsibleItemOptions
   * @property {string} [label] Text displayed for the item; 1-100 characters
   * @property {string} [description] Text displayed below the label; 1-100 characters
   * @property {boolean} [expanded=false] Whether the item is expanded when the message is first displayed
   * @property {CollapsibleItemChildComponentResolvable[]} [components] Components shown when the item is expanded
   */

  /**
   * @param {CollapsibleItem|CollapsibleItemOptions} [data={}] CollapsibleItem to clone or raw data
   * @param {Client} [client] The client constructing this CollapsibleItem, if provided
   */
  constructor(data = {}, client = null) {
    /**
     * Text displayed for the item
     * @type {?string}
     */
    this.label = data.label ?? null;

    /**
     * Text displayed below the label
     * @type {?string}
     */
    this.description = data.description ?? null;

    /**
     * Whether the item is expanded when the message is first displayed
     * @type {boolean}
     */
    this.expanded = data.expanded ?? false;

    /**
     * The components shown when the item is expanded
     * @type {CollapsibleItemChildComponents[]}
     */
    this.components = data.components?.map(c => BaseMessageComponentV2.create(c, client)).filter(Boolean) ?? [];
  }

  /**
   * Sets the label for this collapsible item
   * @param {string} label Text displayed for the item
   * @returns {CollapsibleItem}
   */
  setLabel(label) {
    this.label = Util.verifyString(label, RangeError, 'COLLAPSIBLE_ITEM_LABEL');
    return this;
  }

  /**
   * Sets the description for this collapsible item
   * @param {string} description Text displayed below the label
   * @returns {CollapsibleItem}
   */
  setDescription(description) {
    this.description = Util.verifyString(description, RangeError, 'COLLAPSIBLE_ITEM_DESCRIPTION');
    return this;
  }

  /**
   * Sets whether this collapsible item is expanded by default
   * @param {boolean} [expanded=true] Whether the item is expanded
   * @returns {CollapsibleItem}
   */
  setExpanded(expanded = true) {
    this.expanded = expanded;
    return this;
  }

  /**
   * Adds components to the collapsible item.
   * @param {...CollapsibleItemChildComponentResolvable[]} components The components to add
   * @returns {CollapsibleItem}
   */
  addComponents(...components) {
    this.components.push(...components.flat(Infinity).map(c => BaseMessageComponentV2.create(c)));
    return this;
  }

  /**
   * Sets the components of the collapsible item.
   * @param {...CollapsibleItemChildComponentResolvable[]} components The components to set
   * @returns {CollapsibleItem}
   */
  setComponents(...components) {
    this.spliceComponents(0, this.components.length, components);
    return this;
  }

  /**
   * Removes, replaces, and inserts components in the collapsible item.
   * @param {number} index The index to start at
   * @param {number} deleteCount The number of components to remove
   * @param {...CollapsibleItemChildComponentResolvable[]} [components] The replacing components
   * @returns {CollapsibleItem}
   */
  spliceComponents(index, deleteCount, ...components) {
    this.components.splice(index, deleteCount, ...components.flat(Infinity).map(c => BaseMessageComponentV2.create(c)));
    return this;
  }

  /**
   * Transforms the collapsible item to a plain object.
   * @returns {APICollapsibleItem} The raw data of this item
   */
  toJSON() {
    return {
      label: this.label,
      description: this.description ?? undefined,
      expanded: this.expanded,
      components: this.components.map(c => c.toJSON()),
    };
  }

  /**
   * Constructs a collapsible item
   * @param {CollapsibleItem|CollapsibleItemOptions} data Data for a collapsible item
   * @param {Client} [client] The client constructing this CollapsibleItem, if provided
   * @returns {CollapsibleItem}
   */
  static create(data, client = null) {
    if (data instanceof CollapsibleItem) return data;
    else return new CollapsibleItem(data, client);
  }
}

module.exports = CollapsibleItem;
