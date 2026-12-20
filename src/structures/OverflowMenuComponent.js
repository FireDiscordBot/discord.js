'use strict';

const BaseMessageComponentV2 = require('./BaseMessageComponentV2');
const OverflowMenuGroup = require('./OverflowMenuGroup');
const { MessageComponentTypes } = require('../util/Constants');

/**
 * Represents an overflow menu component containing groups of menu action items.
 * @extends {BaseMessageComponentV2}
 */
class OverflowMenuComponent extends BaseMessageComponentV2 {
  /**
   * Data that can be resolved into groups that can be placed in an overflow menu
   * * OverflowMenuGroup
   * * OverflowMenuGroupOptions
   * @typedef {OverflowMenuGroup|OverflowMenuGroupOptions} OverflowMenuGroupResolvable
   */

  /**
   * @typedef {BaseMessageComponentOptions} OverflowMenuComponentOptions
   * @property {number} [id] Identifier for the overflow menu
   * @property {OverflowMenuGroupResolvable[]} [groups] The groups of menu action items in this overflow menu
   */

  /**
   * @param {OverflowMenuComponent|OverflowMenuComponentOptions} [data={}] OverflowMenuComponent to clone or raw data
   * @param {Client} [client] The client constructing this OverflowMenuComponent, if provided
   */
  constructor(data = {}, client = null) {
    super({ type: 'OVERFLOW_MENU' });

    /**
     * The ID of this overflow menu
     * @type {number}
     */
    this.id = data.id ?? undefined;

    /**
     * The groups in this overflow menu
     * @type {OverflowMenuGroup[]}
     */
    this.groups = data.groups?.map(g => OverflowMenuGroup.create(g, client)) ?? [];
  }

  /**
   * Sets the unique identifier for this component
   * @param {number} id A unique integer to identify the component in messages & interactions
   * @returns {OverflowMenuComponent}
   */
  setId(id) {
    this.id = id;
    return this;
  }

  /**
   * Adds groups to the overflow menu.
   * @param {...OverflowMenuGroupResolvable[]} groups The groups to add
   * @returns {OverflowMenuComponent}
   */
  addGroups(...groups) {
    this.groups.push(...groups.flat(Infinity).map(g => OverflowMenuGroup.create(g)));
    return this;
  }

  /**
   * Sets the groups of the overflow menu.
   * @param {...OverflowMenuGroupResolvable[]} groups The groups to set
   * @returns {OverflowMenuComponent}
   */
  setGroups(...groups) {
    this.spliceGroups(0, this.groups.length, groups);
    return this;
  }

  /**
   * Removes, replaces, and inserts groups in the overflow menu.
   * @param {number} index The index to start at
   * @param {number} deleteCount The number of groups to remove
   * @param {...OverflowMenuGroupResolvable[]} [groups] The replacing groups
   * @returns {OverflowMenuComponent}
   */
  spliceGroups(index, deleteCount, ...groups) {
    this.groups.splice(index, deleteCount, ...groups.flat(Infinity).map(g => OverflowMenuGroup.create(g)));
    return this;
  }

  /**
   * Transforms the overflow menu to a plain object.
   * @returns {APIOverflowMenuComponent} The raw data of this overflow menu
   */
  toJSON() {
    return {
      groups: this.groups.map(g => g.toJSON()),
      type: MessageComponentTypes[this.type],
      id: this.id ?? undefined,
    };
  }
}

module.exports = OverflowMenuComponent;
