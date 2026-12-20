'use strict';

const BaseMessageComponentV2 = require('./BaseMessageComponentV2');
const { RangeError } = require('../errors');
const { MessageComponentTypes } = require('../util/Constants');
const Util = require('../util/Util');

/**
 * Represents a color picker component for modals.
 * @extends {BaseMessageComponentV2}
 */
class ColorPickerComponent extends BaseMessageComponentV2 {
  /**
   * @typedef {BaseMessageComponentOptions} ColorPickerComponentOptions
   * @property {string} [customId] A unique string to be sent in the interaction when submitted
   * @property {number} [id] Identifier for the color picker
   * @property {boolean} [required=true] Whether a color is required to submit the modal
   * @property {ColorResolvable} [default] Color that is pre-selected when the modal opens
   */

  /**
   * @param {ColorPickerComponent|ColorPickerComponentOptions} [data={}] ColorPickerComponent to clone or raw data
   */
  constructor(data = {}) {
    super({ type: 'COLOR_PICKER' });

    this.setup(data);
  }

  setup(data) {
    /**
     * A unique string to be sent in the interaction when submitted
     * @type {?string}
     */
    this.customId = data.custom_id ?? data.customId ?? null;

    /**
     * The ID of this color picker
     * @type {number}
     */
    this.id = data.id ?? undefined;

    /**
     * Whether a color is required to submit the modal
     * @type {boolean}
     */
    this.required = data.required ?? true;

    /**
     * The pre-selected color as an RGB integer
     * @type {?number}
     */
    this.default = data.default !== undefined && data.default !== null ? Util.resolveColor(data.default) : null;
  }

  /**
   * The hexadecimal version of the default color, with a leading hash
   * @type {?string}
   * @readonly
   */
  get hexDefault() {
    return this.default !== null ? `#${this.default.toString(16).padStart(6, '0')}` : null;
  }

  /**
   * Sets the custom id of this color picker
   * @param {string} customId A unique string to be sent in the interaction when submitted
   * @returns {ColorPickerComponent}
   */
  setCustomId(customId) {
    this.customId = Util.verifyString(customId, RangeError, 'COLOR_PICKER_CUSTOM_ID');
    return this;
  }

  /**
   * Sets the unique identifier for this component
   * @param {number} id A unique integer to identify the component in messages & interactions
   * @returns {ColorPickerComponent}
   */
  setId(id) {
    this.id = id;
    return this;
  }

  /**
   * Sets whether a color is required to submit the modal
   * @param {boolean} [required=true] Whether a color is required
   * @returns {ColorPickerComponent}
   */
  setRequired(required = true) {
    this.required = required;
    return this;
  }

  /**
   * Sets the default pre-selected color for this color picker
   * @param {?ColorResolvable} color The default color to pre-select, or null to clear
   * @returns {ColorPickerComponent}
   */
  setDefault(color) {
    this.default = color === null || color === undefined ? null : Util.resolveColor(color);
    return this;
  }

  /**
   * Transforms the color picker into a plain object
   * @returns {APIColorPickerComponent} The raw data of this color picker
   */
  toJSON() {
    return {
      custom_id: this.customId,
      default: this.default ?? undefined,
      required: this.required,
      type: typeof this.type === 'string' ? MessageComponentTypes[this.type] : this.type,
      id: this.id ?? undefined,
    };
  }
}

module.exports = ColorPickerComponent;
