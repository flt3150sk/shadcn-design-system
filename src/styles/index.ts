/**
 * Global style entry point.
 *
 * Importing this module guarantees:
 *  1. Design token CSS variables are registered (`:root`, `.dark`).
 *  2. The reset CSS is applied to the document.
 *
 * Components only need to import their own `*.css.ts`; styles
 * inherit from the cascade established here.
 */

import '../tokens';
import './reset.css';
