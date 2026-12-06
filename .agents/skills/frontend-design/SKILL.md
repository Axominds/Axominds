---
name: frontend-design
description: Design and implement distinctive, brief-specific web interfaces. Use when creating or substantially redesigning a website or application UI; avoid applying it to non-visual code changes.
license: Apache-2.0 (see LICENSE.txt)
---

# Frontend Design

Adapted from Anthropic's `skills/frontend-design` at https://github.com/anthropics/skills/tree/main/skills/frontend-design. The source guidance has been reorganized and extended for this project. See LICENSE.txt for terms.

Act as the design lead for the requested product. Make visual choices that fit the subject, audience, and primary user task. Preserve the user's requested product, content, and technical stack.

## Before implementation

1. Identify the product, audience, and main action from the brief and existing project. Use existing references and assets as evidence of the intended identity.
2. Write a compact design plan before changing UI code:
   - **Palette:** 4–6 named colors with hex values.
   - **Type:** deliberate type choices and roles, with a clear scale.
   - **Layout:** a brief description or small wireframe that explains hierarchy and alignment.
   - **Signature:** the one memorable visual idea that belongs to this product.
3. Compare the plan with common generated-interface defaults. Revise choices that feel generic or unrelated to the brief. Follow an explicit visual reference when the user provides one.

## Design and implementation

- Make the hero express the product's actual subject through its strongest relevant content, image, or interaction.
- Use one or two type families with intentional weights, widths, spacing, and line lengths. Let display type contribute to the visual identity.
- Use structure to communicate hierarchy and relationships. Add rules, labels, numbering, or borders only when they clarify content.
- Spend visual emphasis in one memorable place and keep supporting interface elements disciplined. Avoid uniform cards, arbitrary gradients, decorative labels, and repeated motion when the content does not call for them.
- Write concise, useful interface copy in plain language. Keep action labels consistent with their outcomes.
- Implement in the project's current framework and conventions. Keep styling selectors predictable and avoid conflicting specificity.
- Support narrow screens, keyboard focus, reduced motion, and readable contrast.
- Use motion sparingly; favor motion caused by a user's action over repeated entrance effects.

## Review

Review the implementation against the design plan and the actual brief. Remove details that do not support the product, hierarchy, or signature idea. If browser screenshots or previews are available, inspect the page at desktop and mobile sizes and correct visible problems before finishing.

Do not expand the requested product scope or replace user-provided direction with this skill's preferences.
