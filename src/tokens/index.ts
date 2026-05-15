/**
 * Public entry point for the design token system.
 *
 * Importing this module guarantees all generated CSS variables
 * are registered on `:root` (light theme + primitives) and on
 * `.dark / [data-theme="dark"]` (dark theme).
 *
 * Usage:
 *   import { tokens, palette } from '@/tokens';
 *
 *   const style = {
 *     color: tokens.color.text.default,
 *     padding: tokens.space['200'],
 *   };
 */

import './primitives.css';
import './light.css';
import './dark.css';

export { palette } from './primitives.css';
export { tokens } from './contract.css';
