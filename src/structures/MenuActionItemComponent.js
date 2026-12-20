'use strict';

const BaseMessageComponentV2 = require('./BaseMessageComponentV2');
const { RangeError } = require('../errors');
const { MenuActionItemStyles, MessageComponentTypes } = require('../util/Constants');
const Util = require('../util/Util');

/**
 * Represents a menu action item component inside an overflow menu group.
 * @extends {BaseMessageComponentV2}
 */
class MenuActionItemComponent extends BaseMessageComponentV2 {
  /**
   * @typedef {BaseMessageComponentOptions} MenuActionItemComponentOptions
   * @property {number} [id] Identifier for the menu action item
   * @property {string} [customId] A unique string to be sent in the interaction when clicked
   * @property {string} [label] The text to be displayed on this item
   * @property {MenuActionItemStyleResolvable} [style] The style of this item
   * @property {string} [description] Text displayed below the label
   * @property {string} [url] Optional URL for link-style items
   * @property {EmojiIdentifierResolvable} [emoji] The emoji to be displayed on this item
   * @property {boolean} [disabled=false] Disables the item to prevent interactions
   */

  /**
   * @param {MenuActionItemComponent|MenuActionItemComponentOptions} [data={}]
   * MenuActionItemComponent to clone or raw data
   */
  constructor(data = {}) {
    super({ type: 'MENU_ACTION_ITEM' });

    this.setup(data);
  }

  setup(data) {
    /**
     * The ID of this menu action item
     * @type {number}
     */
    this.id = data.id ?? undefined;

    /**
     * A unique string to be sent in the interaction when clicked
     * @type {?string}
     */
    this.customId = data.custom_id ?? data.customId ?? null;

    /**
     * The text to be displayed on this item
     * @type {?string}
     */
    this.label = data.label ?? null;

    /**
     * The style of this item
     * @type {?MenuActionItemStyle}
     */
    this.style = data.style ? MenuActionItemComponent.resolveStyle(data.style) : null;

    /**
     * Text displayed below the label
     * @type {?string}
     */
    this.description = data.description ?? null;

    /**
     * The URL this item links to, if it is a Link style item
     * @type {?string}
     */
    this.url = data.url ?? null;

    /**
     * Emoji for this item
     * @type {?RawEmoji}
     */
    this.emoji = data.emoji ? Util.resolvePartialEmoji(data.emoji) : null;

    /**
     * Whether this item is currently disabled
     * @type {boolean}
     */
    this.disabled = data.disabled ?? false;
  }

  /**
   * Sets the unique identifier for this component
   * @param {number} id A unique integer to identify the component in messages & interactions
   * @returns {MenuActionItemComponent}
   */
  setId(id) {
    this.id = id;
    return this;
  }

  /**
   * Sets the custom id for this item
   * @param {string} customId A unique string to be sent in the interaction when clicked
   * @returns {MenuActionItemComponent}
   */
  setCustomId(customId) {
    this.customId = Util.verifyString(customId, RangeError, 'MENU_ACTION_ITEM_CUSTOM_ID');
    return this;
  }

  /**
   * Sets the label of this item
   * @param {string} label The text to be displayed on this item
   * @returns {MenuActionItemComponent}
   */
  setLabel(label) {
    this.label = Util.verifyString(label, RangeError, 'MENU_ACTION_ITEM_LABEL');
    return this;
  }

  /**
   * Sets the description of this item
   * @param {string} description Text displayed below the label
   * @returns {MenuActionItemComponent}
   */
  setDescription(description) {
    this.description = Util.verifyString(description, RangeError, 'MENU_ACTION_ITEM_DESCRIPTION');
    return this;
  }

  /**
   * Sets the style of this item
   * @param {MenuActionItemStyleResolvable} style The style of this item
   * @returns {MenuActionItemComponent}
   */
  setStyle(style) {
    this.style = MenuActionItemComponent.resolveStyle(style);
    return this;
  }

  /**
   * Sets the URL of this item.
   * <info>MenuActionItemComponent#style must be LINK when setting a URL</info>
   * @param {string} url The URL of this item
   * @returns {MenuActionItemComponent}
   */
  setURL(url) {
    this.url = Util.verifyString(url, RangeError, 'MENU_ACTION_ITEM_URL');
    return this;
  }

  /**
   * Sets the emoji of this item
   * @param {EmojiIdentifierResolvable} emoji The emoji to be displayed on this item
   * @returns {MenuActionItemComponent}
   */
  setEmoji(emoji) {
    this.emoji = Util.resolvePartialEmoji(emoji);
    return this;
  }

  /**
   * Sets the interactive status of this item
   * @param {boolean} [disabled=true] Whether this item should be disabled
   * @returns {MenuActionItemComponent}
   */
  setDisabled(disabled = true) {
    this.disabled = disabled;
    return this;
  }

  /**
   * Transforms the menu action item to a plain object.
   * @returns {APIMenuActionItemComponent} The raw data of this item
   */
  toJSON() {
    return {
      custom_id: this.customId ?? undefined,
      description: this.description ?? undefined,
      disabled: this.disabled,
      emoji: this.emoji ?? undefined,
      label: this.label,
      style: MenuActionItemStyles[this.style],
      type: MessageComponentTypes[this.type],
      url: this.url ?? undefined,
      id: this.id ?? undefined,
    };
  }

  /**
   * Data that can be resolved to a MenuActionItemStyle. This can be
   * * MenuActionItemStyle
   * * number
   * @typedef {number|MenuActionItemStyle} MenuActionItemStyleResolvable
   */

  /**
   * Resolves the style of a menu action item
   * @param {MenuActionItemStyleResolvable} style The style to resolve
   * @returns {MenuActionItemStyle}
   * @private
   */
  static resolveStyle(style) {
    return typeof style === 'string' ? style : MenuActionItemStyles[style];
  }
}

module.exports = MenuActionItemComponent;
