module.exports = {
  testEnvironment: "node",
  testMatch: [
    "<rootDir>/src/**/__tests__/**/*.test.js",
    "<rootDir>/src/service-tests/**/*.test.js"
  ],
  projects: [
    {
      displayName: "unit",
      testMatch: ["<rootDir>/src/**/__tests__/**/*.test.js"]
    },
    {
      displayName: "service-tests",
      testMatch: ["<rootDir>/src/service-tests/**/*.test.js"]
    }
  ]
};
