/**
 * ======================================================================
 * Stylelint Configuration
 * ======================================================================
 * Purpose: Defines linting rules for CSS/SCSS to ensure consistent
 *          styling, ordering, and best practices across the repository.
 * Docs:    https://stylelint.io/user-guide/configure
 * ======================================================================
 */

const config = {
  // ---- Ruleset Inheritance ----
  extends: ['@vijayhardaha/dev-config/stylelint'],

  // ---- Rule Customization ----
  rules: {
    // Handle specific edge cases in SCSS development
    'at-rule-no-vendor-prefix': null,
    'at-rule-no-deprecated': null,

    // Legacy HTML elements (<tt>, <acronym>, <center>) are deprecated but
    // still render in browsers and still appear in the markup of the sites
    // these userstyles target, so selectors matching them must stay.
    'selector-no-deprecated': [true, { ignoreSelectors: ['center', 'tt', 'acronym'] }],
  },
};

export default config;
