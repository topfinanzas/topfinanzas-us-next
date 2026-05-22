import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextCoreWebVitals,
  {
    rules: {
      "react-hooks/purity": "off",
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/static-components": "off",
    },
  },
  {
    files: ["app/**/page.tsx"],
    rules: {
      "react/no-unescaped-entities": "off",
    },
  },
  {
    files: [
      "components/credit-card-form.tsx",
      "components/credit-card-form-to-product.tsx",
      "components/forms/credit-card-application-form.tsx",
      "components/mdx/blog-layout.tsx",
    ],
    rules: {
      "react/no-unescaped-entities": "off",
    },
  },
];

export default eslintConfig;