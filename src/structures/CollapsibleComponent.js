'use strict';

const BaseMessageComponentV2 = require('./BaseMessageComponentV2');
const CollapsibleItem = require('./CollapsibleItem');
const { MessageComponentTypes } = require('../util/Constants');

/**
 * Represents a collapsible component containing expandable items.
 * @extends {BaseMessageComponentV2}
 */
class CollapsibleComponent extends BaseMessageComponentV2 {
  /**
   * Data that can be resolved into items that can be placed in a collapsible component
   * * CollapsibleItem
   * * CollapsibleItemOptions
   * @typedef {CollapsibleItem|CollapsibleItemOptions} CollapsibleItemResolvable
   */

  /**
   * @typedef {BaseMessageComponentOptions} CollapsibleComponentOptions
   * @property {number} [id] Identifier for the collapsible component
   * @property {CollapsibleItemResolvable[]} [items] The items to place in this collapsible component
   */

  /**
   * @param {CollapsibleComponent|CollapsibleComponentOptions} [data={}] CollapsibleComponent to clone or raw data
   * @param {Client} [client] The client constructing this CollapsibleComponent, if provided
   */
  constructor(data = {}, client = null) {
    super({ type: 'COLLAPSIBLE' });

    /**
     * The ID of this collapsible component
     * @type {number}
     */
    this.id = data.id ?? undefined;

    /**
     * The items in this collapsible component
     * @type {CollapsibleItem[]}
     */
    this.items = data.items?.map(i => CollapsibleItem.create(i, client)) ?? [];
  }

  /**
   * Sets the unique identifier for this component
   * @param {number} id A unique integer to identify the component in messages & interactions
   * @returns {CollapsibleComponent}
   */
  setId(id) {
    this.id = id;
    return this;
  }

  /**
   * Adds items to the collapsible component.
   * @param {...CollapsibleItemResolvable[]} items The items to add
   * @returns {CollapsibleComponent}
   */
  addItems(...items) {
    this.items.push(...items.flat(Infinity).map(i => CollapsibleItem.create(i)));
    return this;
  }

  /**
   * Sets the items of the collapsible component.
   * @param {...CollapsibleItemResolvable[]} items The items to set
   * @returns {CollapsibleComponent}
   */
  setItems(...items) {
    this.spliceItems(0, this.items.length, items);
    return this;
  }

  /**
   * Removes, replaces, and inserts items in the collapsible component.
   * @param {number} index The index to start at
   * @param {number} deleteCount The number of items to remove
   * @param {...CollapsibleItemResolvable[]} [items] The replacing items
   * @returns {CollapsibleComponent}
   */
  spliceItems(index, deleteCount, ...items) {
    this.items.splice(index, deleteCount, ...items.flat(Infinity).map(i => CollapsibleItem.create(i)));
    return this;
  }

  /**
   * Transforms the collapsible component to a plain object.
   * @returns {APICollapsibleComponent} The raw data of this collapsible component
   */
  toJSON() {
    return {
      items: this.items.map(i => i.toJSON()),
      type: MessageComponentTypes[this.type],
      id: this.id ?? undefined,
    };
  }
}

module.exports = CollapsibleComponent;
