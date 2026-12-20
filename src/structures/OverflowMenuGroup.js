'use strict';

const BaseMessageComponentV2 = require('./BaseMessageComponentV2');
const { RangeError } = require('../errors');
const Util = require('../util/Util');

/**
 * Represents a group of menu action items within an overflow menu component.
 */
class OverflowMenuGroup {
  /**
   * Data that can be resolved into menu action items for an overflow menu group
   * * MenuActionItemComponent
   * * MenuActionItemComponentOptions
   * @typedef {MenuActionItemComponent|MenuActionItemComponentOptions} MenuActionItemResolvable
   */

  /**
   * @typedef {Object} OverflowMenuGroupOptions
   * @property {string} [label] Header text displayed above the group; 1-80 characters
   * @property {MenuActionItemResolvable[]} [components] The menu action items in this group
   */

  /**
   * @param {OverflowMenuGroup|OverflowMenuGroupOptions} [data={}] OverflowMenuGroup to clone or raw data
   * @param {Client} [client] The client constructing this OverflowMenuGroup, if provided
   */
  constructor(data = {}, client = null) {
    /**
     * Header text displayed above the group
     * @type {?string}
     */
    this.label = data.label ?? null;

    /**
     * The menu action items in this group
     * @type {MenuActionItemComponent[]}
     */
    this.components = data.components?.map(c => BaseMessageComponentV2.create(c, client)).filter(Boolean) ?? [];
  }

  /**
   * Sets the header label for this group
   * @param {string} label Header text displayed above the group
   * @returns {OverflowMenuGroup}
   */
  setLabel(label) {
    this.label = Util.verifyString(label, RangeError, 'OVERFLOW_MENU_GROUP_LABEL');
    return this;
  }

  /**
   * Adds menu action items to the group.
   * @param {...MenuActionItemResolvable[]} components The components to add
   * @returns {OverflowMenuGroup}
   */
  addComponents(...components) {
    this.components.push(...components.flat(Infinity).map(c => BaseMessageComponentV2.create(c)));
    return this;
  }

  /**
   * Sets the menu action items of the group.
   * @param {...MenuActionItemResolvable[]} components The components to set
   * @returns {OverflowMenuGroup}
   */
  setComponents(...components) {
    this.spliceComponents(0, this.components.length, components);
    return this;
  }

  /**
   * Removes, replaces, and inserts menu action items in the group.
   * @param {number} index The index to start at
   * @param {number} deleteCount The number of components to remove
   * @param {...MenuActionItemResolvable[]} [components] The replacing components
   * @returns {OverflowMenuGroup}
   */
  spliceComponents(index, deleteCount, ...components) {
    this.components.splice(index, deleteCount, ...components.flat(Infinity).map(c => BaseMessageComponentV2.create(c)));
    return this;
  }

  /**
   * Transforms the overflow menu group to a plain object.
   * @returns {APIOverflowMenuGroup} The raw data of this group
   */
  toJSON() {
    return {
      label: this.label ?? undefined,
      components: this.components.map(c => c.toJSON()),
    };
  }

  /**
   * Constructs an overflow menu group
   * @param {OverflowMenuGroup|OverflowMenuGroupOptions} data Data for an overflow menu group
   * @param {Client} [client] The client constructing this OverflowMenuGroup, if provided
   * @returns {OverflowMenuGroup}
   */
  static create(data, client = null) {
    if (data instanceof OverflowMenuGroup) return data;
    else return new OverflowMenuGroup(data, client);
  }
}

module.exports = OverflowMenuGroup;
